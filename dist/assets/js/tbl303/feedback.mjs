export function isFeedbackRecipient(value) {
  return typeof value === 'string' && value.length <= 254 &&
    /^[a-z0-9_+-]+(?:\.[a-z0-9_+-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}$/i.test(value);
}

export function createFeedbackDraft({ name, email, type, subject, message }) {
  return {
    subject: `[${type}] ${subject.trim().replace(/[\r\n]/g, ' ')}`,
    body: `Tür: ${type}\nAd: ${name.trim()}\nE-posta: ${email.trim()}\n\n${message.trim()}`
  };
}

export function feedbackMailto(recipient, draft) {
  if (!isFeedbackRecipient(recipient)) return null;
  return `mailto:${recipient}?subject=${encodeURIComponent(draft.subject)}&body=${encodeURIComponent(draft.body.replace(/\r?\n/g, '\r\n'))}`;
}
