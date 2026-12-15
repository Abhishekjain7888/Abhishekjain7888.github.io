import { useEffect, useRef, useState } from 'react';
import { Icon } from './Icon.jsx';
import './contact.css';

const emptyMessage = { name: '', email: '', phone: '', message: '' };

export default function Contact() {
  const [details, setDetails] = useState(emptyMessage);
  const [preview, setPreview] = useState(null);
  const previewHeading = useRef(null);

  useEffect(() => {
    if (preview) previewHeading.current?.focus({ preventScroll: false });
  }, [preview]);

  function update(event) {
    event.target.setCustomValidity('');
    setDetails(previous => ({ ...previous, [event.target.name]: event.target.value }));
    setPreview(null);
  }

  function review(event) {
    event.preventDefault();
    const clean = Object.fromEntries(Object.entries(details).map(([key, value]) => [key, value.trim()]));
    for (const key of ['name', 'message']) {
      if (!clean[key]) {
        const field = event.currentTarget.elements.namedItem(key);
        field.setCustomValidity(key === 'name' ? 'Please enter your name.' : 'Please enter a message.');
        field.reportValidity();
        return;
      }
    }
    // Local preview only. Add Gmail delivery through a server-side endpoint later.
    setPreview(clean);
  }

  return <div className="contact-page">
    <div className="contact-heading"><span className="contact-symbol"><Icon name="mail" size={25} /></span><div><p className="eyebrow">CONTACT</p><h1>Say hello.</h1></div></div>
    <p className="contact-intro">Introduce yourself and tell me what you’d like to talk about.</p>
    <p className="contact-availability" id="contact-availability">This form is a preview. Sending messages will be available soon.</p>
    <form className="contact-form" onSubmit={review} aria-describedby="contact-availability">
      <div className="contact-fields-grid">
        <label htmlFor="contact-name">Your name<input id="contact-name" name="name" autoComplete="name" placeholder="Full name" required maxLength={100} value={details.name} onChange={update} /></label>
        <label htmlFor="contact-email">Email address<input id="contact-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required maxLength={254} value={details.email} onChange={update} /></label>
        <label className="contact-full-width" htmlFor="contact-phone"><span>Phone number <span className="contact-optional">optional</span></span><input id="contact-phone" name="phone" type="tel" autoComplete="tel" placeholder="Include your country code" maxLength={30} value={details.phone} onChange={update} /></label>
        <label className="contact-full-width" htmlFor="contact-message">Your message<textarea id="contact-message" name="message" placeholder="What would you like to share?" required maxLength={5000} rows={5} value={details.message} onChange={update} aria-describedby="contact-message-count" /><span className="contact-character-count" id="contact-message-count">{details.message.length.toLocaleString()} / 5,000</span></label>
      </div>
      <div className="contact-actions"><button className="contact-review-button" type="submit">Preview message</button><button className="primary-button contact-send-button" type="button" disabled aria-describedby="contact-availability"><Icon name="mail" size={17} />Send message</button></div>
    </form>
    {preview && <section className="contact-preview" aria-labelledby="contact-preview-heading"><h2 id="contact-preview-heading" ref={previewHeading} tabIndex={-1}>Your message preview</h2><dl><div><dt>Name</dt><dd>{preview.name}</dd></div><div><dt>Email</dt><dd>{preview.email}</dd></div>{preview.phone && <div><dt>Phone</dt><dd>{preview.phone}</dd></div>}</dl><p>{preview.message}</p><span>Preview only. Nothing has been sent.</span></section>}
  </div>;
}
