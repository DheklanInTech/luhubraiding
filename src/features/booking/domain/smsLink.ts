/**
 * An `sms:` link that opens the visitor's default messaging app with the
 * message already typed to `phone`.
 *
 * `?&body=` is the form both iOS Messages and Android messaging apps accept.
 */
export function smsLink(phone: string, message: string): string {
  const number = phone.replace(/[^\d+]/g, "");
  return `sms:${number}?&body=${encodeURIComponent(message)}`;
}
