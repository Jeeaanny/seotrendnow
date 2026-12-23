// Sends lead events to GA4 so calls, messages and sign-ups can be counted as key events.
//   generate_lead   contact form sent (fired by contact-form.ts after Formspree accepts it)
//   sign_up         blog subscription sent (same)
//   book_call_click a Calendly link was clicked
//   whatsapp_click  a WhatsApp link was clicked
//   email_click     an email link was clicked
// No names, emails or message text are ever sent.
type Gtag = (command: 'event', name: string, params?: Record<string, string>) => void;

export function track(name: string, params: Record<string, string> = {}) {
  const gtag = (window as unknown as { gtag?: Gtag }).gtag;
  gtag?.('event', name, params);
}

const LINKS: [string, string][] = [
  ['https://calendly.com/', 'book_call_click'],
  ['https://wa.me/', 'whatsapp_click'],
  ['mailto:', 'email_click'],
];

export function trackLinkClicks() {
  document.addEventListener('click', (e) => {
    const link = e.target instanceof Element ? e.target.closest<HTMLAnchorElement>('a[href]') : null;
    const match = link && LINKS.find(([start]) => link.href.startsWith(start));
    if (match) track(match[1], { page_path: location.pathname });
  });
}
