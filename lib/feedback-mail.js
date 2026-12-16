/**
 * The email the feedback form prepares (components/FeedbackForm), as a mailto: address.
 * details: [[label, value]], empty values are left out.
 */
export function feedbackMail({ email, subject, message, details }) {
  const lines = details.filter(([, value]) => value?.trim()).map(([label, value]) => `${label.replace(/ \(.*\)$/, "")}: ${value.trim()}`);
  const body = [message.trim(), ...(lines.length ? ["", ...lines] : [])].join("\n").replace(/\r?\n/g, "\r\n");
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
