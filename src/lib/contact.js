import profile from '../data/profile.js';

export const contactEndpoint = `https://formsubmit.co/ajax/${profile.email}`;
export const contactSubject = 'Portfolio message — byabhishek.me';

// FormSubmit is the delivery service. No Gmail credentials belong in this app.
export async function sendContactMessage(details, fetcher = fetch) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 30_000);
  let response;
  let result;

  try {
    response = await fetcher(contactEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({
        name: details.name,
        email: details.email,
        phone: details.phone || 'Not provided',
        message: details.message,
        _replyto: details.email,
        _subject: contactSubject,
        _template: 'table',
        _url: 'https://byabhishek.me/',
        _honey: details._honey || '',
      }),
    });
    result = await response.json();
  } catch {
    throw new Error('Delivery could not be confirmed. Your message is still here. Wait a moment before trying again, or email me directly.');
  } finally {
    clearTimeout(timeout);
  }

  if (/activat|confirm.*email/i.test(String(result?.message || ''))) {
    throw new Error('Email delivery is being set up. Your message is still here; please use the email link above.');
  }
  if (response.status === 429) {
    throw new Error('Too many attempts. Please wait before trying again, or email me directly.');
  }
  if (!response.ok || (result?.success !== true && result?.success !== 'true')) {
    throw new Error('Your message was not accepted. Please try again later, or email me directly.');
  }
}
