import { button, element } from './admin-ui.mjs';
import { attachmentLabel, attachmentSlot, attachmentSlots, readAttachmentMetadata } from './announcement-files.mjs';
import { announcementAttachments, editableAnnouncementAttachments } from './announcements.mjs';
import { CatalogFieldError } from './catalog-content.mjs';

const sizes = new Intl.NumberFormat('tr-TR');

export function attachmentFields(record) {
  const group = element('fieldset', '', 'col-12');
  group.dataset.field = 'attachments';
  group.append(element('legend', 'Duyuru ekleri', 'h6'), element('p',
    'Dosya seçimi akademik demo içindir. Yalnızca dosya adı, türü ve boyutu saklanır. Seçilen dosyalar yüklenmez ve ziyaretçiler için indirme bağlantısı oluşmaz.',
    'alert alert-secondary'));
  const grid = element('div', '', 'row g-3');
  group.append(grid);
  const assigned = editableAnnouncementAttachments(record);
  let legacy = announcementAttachments(record).find(attachment => !assigned.includes(attachment));
  const slots = [];

  for (const [kind, config] of Object.entries(attachmentSlots)) {
    let current = assigned.find(item => attachmentSlot(item) === kind);
    let revision = 0;
    let pending = false;
    let visibleUrl;
    let candidateUrl;
    const item = element('div', '', 'col-12 col-xl-4');
    const card = element('div', '', 'card card-body mb-0 h-100');
    const label = element('label', config.label + ' dosyası', 'form-label');
    const input = element('input', '', 'form-control');
    input.id = 'announcement-file-' + kind;
    input.type = 'file';
    input.accept = config.accept;
    label.htmlFor = input.id;
    const info = element('p', '', 'small mb-2 mt-2');
    const feedback = element('p', '', 'small mb-2');
    feedback.id = input.id + '-feedback';
    feedback.setAttribute('role', 'status');
    input.setAttribute('aria-describedby', feedback.id);
    const remove = button('Eki kaldır', 'btn btn-sm btn-outline-danger align-self-start');
    const preview = kind === 'image' ? element('img', '', 'platform-attachment-preview rounded mt-2') : null;
    if (preview) {
      preview.alt = 'Seçilen görselin geçici önizlemesi';
      preview.hidden = true;
    }

    function describe() {
      remove.hidden = !current && !pending;
      info.textContent = current
        ? current.name + ' · ' + attachmentLabel(current) + ' · ' + sizes.format(current.sizeBytes) + ' bayt'
        : 'Ek seçilmedi.';
    }

    function clearPreview() {
      if (!preview) return;
      if (visibleUrl) URL.revokeObjectURL(visibleUrl);
      visibleUrl = undefined;
      preview.removeAttribute('src');
      preview.hidden = true;
    }

    function stopPending() {
      revision++;
      pending = false;
      if (candidateUrl) URL.revokeObjectURL(candidateUrl);
      candidateUrl = undefined;
    }

    input.addEventListener('change', async () => {
      const file = input.files[0];
      if (!file) return;
      stopPending();
      const selected = revision;
      pending = true;
      feedback.className = 'small mb-2 text-muted';
      feedback.textContent = 'Dosya kontrol ediliyor…';
      input.removeAttribute('aria-invalid');
      describe();
      try {
        const metadata = await readAttachmentMetadata(file, kind);
        if (selected !== revision) return;
        if (preview) {
          candidateUrl = URL.createObjectURL(file);
          const image = new Image();
          image.src = candidateUrl;
          try {
            await image.decode();
          } catch {
            throw new Error('Görsel tarayıcıda açılamadı.');
          }
          if (selected !== revision) return;
          clearPreview();
          visibleUrl = candidateUrl;
          candidateUrl = undefined;
          preview.src = visibleUrl;
          preview.hidden = false;
        }
        current = metadata;
        feedback.className = 'small mb-2 text-success';
        feedback.textContent = 'Dosya uygun. Kaydettiğinizde yalnızca dosya bilgileri saklanacak.';
      } catch (error) {
        if (selected !== revision) return;
        input.setAttribute('aria-invalid', 'true');
        feedback.className = 'small mb-2 text-danger';
        feedback.textContent = error.message + (current ? ' Önceki ek korundu.' : '');
      } finally {
        if (selected === revision) {
          stopPending();
          input.value = '';
          describe();
        }
      }
    });

    remove.addEventListener('click', () => {
      stopPending();
      clearPreview();
      current = undefined;
      input.value = '';
      input.removeAttribute('aria-invalid');
      feedback.className = 'small mb-2 text-muted';
      feedback.textContent = 'Ek kaldırıldı.';
      describe();
      input.focus();
    });

    card.append(label, input, info, feedback, remove);
    if (preview) card.append(preview);
    item.append(card);
    grid.append(item);
    describe();
    slots.push({
      value() {
        if (pending) throw new CatalogFieldError('Dosya kontrolü tamamlandıktan sonra kaydedin.', 'attachments');
        return current;
      },
      dispose() {
        if (pending) {
          feedback.className = 'small mb-2 text-muted';
          feedback.textContent = 'Dosya kontrolü durdu. Dosyayı yeniden seçebilirsiniz.';
        }
        stopPending();
        clearPreview();
        input.value = '';
        describe();
      }
    });
  }

  if (legacy) {
    const previous = element('div', '', 'mt-3');
    const remove = button('Önceki eki kaldır', 'btn btn-sm btn-outline-danger');
    previous.append(element('p', 'Önceki ek · ' + legacy.name + ' · ' + attachmentLabel(legacy) + ' · ' +
      sizes.format(legacy.sizeBytes) + ' bayt', 'small mb-1'), remove);
    remove.addEventListener('click', () => {
      legacy = undefined;
      previous.remove();
      group.querySelector('input').focus();
    });
    group.append(previous);
  }

  return {
    group,
    values: () => ({ attachments: slots.map(slot => slot.value()).filter(Boolean), legacy }),
    dispose: () => slots.forEach(slot => slot.dispose())
  };
}
