export type ObservedEmail = {
  email: string;
  journalistsOnly: boolean;
};

const EMAIL = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi;

/** Emails physically present in source text. A journalists-only inbox is flagged, not offered as a fundraising route. */
export function observeEmails(text: string): ObservedEmail[] {
  const found = new Map<string, ObservedEmail>();
  for (const match of text.matchAll(EMAIL)) {
    const email = match[0].toLowerCase();
    const start = Math.max(0, (match.index ?? 0) - 220);
    const context = text.slice(start, (match.index ?? 0) + email.length + 220).toLowerCase();
    const journalistsOnly = /journalist|media quer|media enquir/.test(context);
    found.set(email, { email, journalistsOnly });
  }
  return [...found.values()];
}
