const mib = 1024 * 1024;
const types = {
  pdf: { slot: 'pdf', mime: 'application/pdf', aliases: ['application/x-pdf'], signature: bytes => prefix(bytes, [37, 80, 68, 70, 45]) },
  doc: { slot: 'word', mime: 'application/msword', aliases: ['application/vnd.ms-word', 'application/x-msword'],
    signature: bytes => prefix(bytes, [208, 207, 17, 224, 161, 177, 26, 225]) },
  docx: { slot: 'word', mime: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    aliases: ['application/zip', 'application/x-zip-compressed'], signature: bytes => prefix(bytes, [80, 75, 3, 4]) },
  png: { slot: 'image', mime: 'image/png', aliases: ['image/x-png'], signature: bytes => prefix(bytes, [137, 80, 78, 71, 13, 10, 26, 10]) },
  jpg: { slot: 'image', mime: 'image/jpeg', aliases: ['image/jpg', 'image/pjpeg'], signature: bytes => prefix(bytes, [255, 216, 255]) },
  webp: { slot: 'image', mime: 'image/webp', signature: bytes => prefix(bytes, [82, 73, 70, 70]) && prefix(bytes.slice(8), [87, 69, 66, 80]) }
};
types.jpeg = types.jpg;

export const attachmentSlots = {
  pdf: { label: 'PDF', accept: '.pdf,application/pdf', max: 10 * mib },
  word: { label: 'Word', accept: '.doc,.docx,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document', max: 10 * mib },
  image: { label: 'Görsel', accept: '.png,.jpg,.jpeg,.webp,image/png,image/jpeg,image/webp', max: 5 * mib }
};

function prefix(bytes, sequence) {
  return sequence.every((value, index) => bytes[index] === value);
}

function typeFor(name) {
  const extension = /\.([a-z0-9]+)$/i.exec(name)?.[1].toLowerCase();
  return Object.hasOwn(types, extension) ? types[extension] : null;
}

export function attachmentSlot({ name, path, mimeType }) {
  if (path && mimeType.startsWith('image/')) return 'image';
  return typeFor(path ?? name)?.slot;
}

export function attachmentLabel(file) {
  const slot = attachmentSlot(file);
  return attachmentSlots[slot]?.label ?? (file.mimeType.startsWith('image/') ? 'Görsel' : 'Dosya');
}

export function isPickedAttachment({ name, mimeType, sizeBytes }) {
  const type = typeFor(name);
  return Boolean(type && mimeType === type.mime && sizeBytes > 0 && sizeBytes <= attachmentSlots[type.slot].max);
}

export async function readAttachmentMetadata(file, slot) {
  const type = typeFor(file.name);
  if (!type || type.slot !== slot) throw new Error(attachmentSlots[slot].label + ' alanı için listelenen uzantılardan birini seçin.');
  if (!/^[^/\\\u0000-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069]{1,160}$/u.test(file.name)) {
    throw new Error('Dosya adı geçersiz veya 160 karakterden uzun.');
  }
  if (!Number.isSafeInteger(file.size) || file.size < 1 || file.size > attachmentSlots[slot].max) {
    throw new Error('Dosya boş olmamalı ve boyutu ' + (attachmentSlots[slot].max / mib) + ' MiB sınırını aşmamalı.');
  }
  const reported = file.type.toLowerCase().trim();
  if (reported && reported !== 'application/octet-stream' && reported !== type.mime && !type.aliases?.includes(reported)) {
    throw new Error('Tarayıcının bildirdiği dosya türü uzantıyla uyuşmuyor.');
  }
  const header = new Uint8Array(await file.slice(0, 12).arrayBuffer());
  if (!type.signature(header)) throw new Error('Dosya başlığı seçilen biçimle uyuşmuyor.');
  return { name: file.name, mimeType: type.mime, sizeBytes: file.size };
}
