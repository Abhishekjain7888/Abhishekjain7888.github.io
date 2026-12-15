import { useEffect, useRef, useState } from 'react';
import profile from '../data/profile.js';
import { sendContactMessage } from '../lib/contact.js';
import { Icon } from './Icon.jsx';
import './contact.css';

const emptyMessage = { name: '', email: '', phone: '', message: '' };

export default function Contact() {
  const [details, setDetails] = useState(emptyMessage);
  const [preview, setPreview] = useState(null);
  const [status, setStatus] = useState({ type: 'idle', text: '' });
  const previewHeading = useRef(null);
  const statusMessage = useRef(null);
  const inFlight = useRef(false);
  const sending = status.type === 'sending';

  useEffect(() => {
    if (preview) previewHeading.current?.focus({ preventScroll: false });
  }, [preview]);

  useEffect(() => {
    if (status.type === 'success' || status.type === 'error') {
      statusMessage.current?.focus();
    }
  }, [status]);

  function update(event) {
    event.target.setCustomValidity('');
    setDetails(previous => ({ ...previous, [event.target.name]: event.target.value }));
    setPreview(null);
    setStatus({ type: 'idle', text: '' });
  }

  async function submit(event) {
    event.preventDefault();
    if (inFlight.current) return;
    const clean = Object.fromEntries(Object.entries(details).map(([key, value]) => [key, value.trim()]));
    for (const key of ['name', 'message']) {
      if (!clean[key]) {
        const field = event.currentTarget.elements.namedItem(key);
        field.setCustomValidity(key === 'name' ? 'Please enter your name.' : 'Please enter a message.');
        field.reportValidity();
        return;
      }
    }
    if (event.nativeEvent.submitter?.value === 'preview') {
      setStatus({ type: 'idle', text: '' });
      setPreview(clean);
      return;
    }

    const honey = event.currentTarget.elements.namedItem('_honey').value;
    inFlight.current = true;
    setStatus({ type: 'sending', text: 'Sending your message…' });
    setPreview(null);
    try {
      await sendContactMessage({ ...clean, _honey: honey });
      setDetails(emptyMessage);
      setStatus({ type: 'success', text: 'Message sent. Thanks for getting in touch!' });
    } catch (error) {
      setStatus({ type: 'error', text: error.message });
    } finally {
      inFlight.current = false;
    }
  }

  return <div className="contact-page">
    <div className="contact-heading"><span className="contact-symbol"><Icon name="mail" size={25} /></span><div><p className="eyebrow">CONTACT</p><h1>Say hello.</h1></div></div>
    <p className="contact-intro">Introduce yourself and tell me what you’d like to talk about.</p>
    <p className="contact-availability">Prefer email? <a href={`mailto:${profile.email}`}>{profile.email}</a></p>
    <form className="contact-form" onSubmit={submit} aria-describedby="contact-privacy" aria-busy={sending}>
      <fieldset disabled={sending}>
      <legend className="sr-only">Your contact details and message</legend>
      <input type="text" name="_honey" className="contact-honeypot" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className="contact-fields-grid">
        <label htmlFor="contact-name">Your name<input id="contact-name" name="name" autoComplete="name" placeholder="Full name" required maxLength={100} value={details.name} onChange={update} /></label>
        <label htmlFor="contact-email">Email address<input id="contact-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required maxLength={254} value={details.email} onChange={update} /></label>
        <label className="contact-full-width" htmlFor="contact-phone"><span>Phone number <span className="contact-optional">optional</span></span><input id="contact-phone" name="phone" type="tel" autoComplete="tel" placeholder="Include your country code" maxLength={30} value={details.phone} onChange={update} /></label>
        <label className="contact-full-width" htmlFor="contact-message">Your message<textarea id="contact-message" name="message" placeholder="What would you like to share?" required maxLength={5000} rows={5} value={details.message} onChange={update} aria-describedby="contact-message-count" /><span className="contact-character-count" id="contact-message-count">{details.message.length.toLocaleString()} / 5,000</span></label>
      </div>
      <div className="contact-actions"><button className="primary-button contact-send-button" type="submit" value="send"><Icon name="mail" size={17} />{sending ? 'Sending…' : 'Send message'}</button><button className="contact-review-button" type="submit" value="preview">Preview message</button></div>
      </fieldset>
      <p className="contact-privacy" id="contact-privacy">When you send, your name, contact details and message are shared with Abhishek through <a href="https://formsubmit.co/" target="_blank" rel="noreferrer">FormSubmit</a>.</p>
      <div className="contact-status-region" aria-live="polite" aria-atomic="true">{status.text && <p className={`contact-status contact-status-${status.type}`} ref={statusMessage} tabIndex={-1}>{status.text}</p>}</div>
    </form>
    {preview && <section className="contact-preview" aria-labelledby="contact-preview-heading"><h2 id="contact-preview-heading" ref={previewHeading} tabIndex={-1}>Your message preview</h2><dl><div><dt>Name</dt><dd>{preview.name}</dd></div><div><dt>Email</dt><dd>{preview.email}</dd></div>{preview.phone && <div><dt>Phone</dt><dd>{preview.phone}</dd></div>}</dl><p>{preview.message}</p><span>Preview only. Nothing has been sent.</span></section>}
  </div>;
}
