import { useState, useEffect, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Mail, MessageSquare, Handshake, ShieldCheck, CheckCircle2, Send } from 'lucide-react';
import './FormPages.css';

interface ContactFormState {
  name: string;
  clinicOrOrg: string;
  topic: string;
  email: string;
  phone: string;
  message: string;
}

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const initialTopic =
    searchParams.get('topic') === 'quote' ? 'Custom Quote Request' : 'General Enquiry';

  const [form, setForm] = useState<ContactFormState>({
    name: '',
    clinicOrOrg: '',
    topic: initialTopic,
    email: '',
    phone: '',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormState, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (searchParams.get('topic') === 'quote') {
      setForm((prev) => ({ ...prev, topic: 'Custom Quote Request' }));
    }
  }, [searchParams]);

  const validate = (): boolean => {
    const next: Partial<Record<keyof ContactFormState, string>> = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!form.email.trim() || !form.email.includes('@')) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim()) next.message = 'Please enter a brief message.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  return (
    <>
      <section className="form-page-hero section-offwhite">
        <div className="container">
          <span className="eyebrow">Contact Us</span>
          <h1 className="form-page-title">We&apos;d Love to Hear From You</h1>
          <p className="form-page-subtitle">
            Reach out for general enquiries, custom clinic quotes, or business partnership
            discussions.
          </p>
        </div>
      </section>

      <section className="section section-white">
        <div className="container form-layout-grid">
          <div className="info-stack">
            <div className="channel-list">
              <div className="channel-row">
                <div className="channel-icon" aria-hidden="true">
                  <Mail size={18} />
                </div>
                <div>
                  <div className="channel-label">General Enquiries &amp; Custom Quotes</div>
                  <div className="channel-value">
                    [Official email placeholder — e.g. hello@medivoai.com]
                  </div>
                </div>
              </div>

              <div className="channel-row">
                <div className="channel-icon" aria-hidden="true">
                  <MessageSquare size={18} />
                </div>
                <div>
                  <div className="channel-label">WhatsApp Contact Option</div>
                  <div className="channel-value">
                    [Official WhatsApp Business number placeholder — to be added]
                  </div>
                </div>
              </div>

              <div className="channel-row">
                <div className="channel-icon" aria-hidden="true">
                  <Handshake size={18} />
                </div>
                <div>
                  <div className="channel-label">Business Partnerships</div>
                  <div className="channel-value">
                    Open to clinic networks, healthcare associations, and technology collaborators.
                  </div>
                </div>
              </div>
            </div>

            <div className="privacy-notice-box" role="note">
              <div className="privacy-notice-head">
                <ShieldCheck size={18} aria-hidden="true" />
                <span>Clinic &amp; Partner Privacy</span>
              </div>
              <p>
                Please do not include patient personal or medical data in your message. Information
                shared here is used solely to respond to your enquiry.
              </p>
            </div>
          </div>

          <div>
            {submitted ? (
              <div className="form-success-panel" role="status">
                <div className="form-success-icon" aria-hidden="true">
                  <CheckCircle2 size={24} />
                </div>
                <h2>Message Received</h2>
                <p>
                  Thank you, <strong>{form.name}</strong>. Your{' '}
                  <strong>{form.topic.toLowerCase()}</strong> has been recorded.
                </p>
                <p>
                  <em>Note:</em> This interactive preview validates and displays your submission
                  locally; connect your live email or CRM endpoint before deployment.
                </p>
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => {
                    setForm({
                      name: '',
                      clinicOrOrg: '',
                      topic: 'General Enquiry',
                      email: '',
                      phone: '',
                      message: '',
                    });
                    setSubmitted(false);
                  }}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form className="form-card" onSubmit={handleSubmit} noValidate>
                <h2 className="form-card-title">Send Us a Message</h2>
                <p className="form-card-sub">
                  Select your enquiry type and share a few details below.
                </p>

                <div className="form-grid-2">
                  <div className="form-field">
                    <label htmlFor="contact-name" className="form-label">
                      Your Name <span className="form-required">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      className={`form-input ${errors.name ? 'has-error' : ''}`}
                      placeholder="Full name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                    />
                    {errors.name && <span className="form-error-msg">{errors.name}</span>}
                  </div>

                  <div className="form-field">
                    <label htmlFor="contact-org" className="form-label">
                      Clinic or Organization
                    </label>
                    <input
                      id="contact-org"
                      type="text"
                      className="form-input"
                      placeholder="Optional"
                      value={form.clinicOrOrg}
                      onChange={(e) => setForm({ ...form, clinicOrOrg: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor="contact-topic" className="form-label">
                    Enquiry Type
                  </label>
                  <select
                    id="contact-topic"
                    className="form-select"
                    value={form.topic}
                    onChange={(e) => setForm({ ...form, topic: e.target.value })}
                  >
                    <option value="General Enquiry">General Enquiry</option>
                    <option value="Custom Quote Request">Custom Quote Request</option>
                    <option value="Business Partnership">Business Partnership</option>
                    <option value="Early Pilot Programme">Early Pilot Programme</option>
                  </select>
                </div>

                <div className="form-grid-2">
                  <div className="form-field">
                    <label htmlFor="contact-email" className="form-label">
                      Email Address <span className="form-required">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      className={`form-input ${errors.email ? 'has-error' : ''}`}
                      placeholder="name@clinic.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                    />
                    {errors.email && <span className="form-error-msg">{errors.email}</span>}
                  </div>

                  <div className="form-field">
                    <label htmlFor="contact-phone" className="form-label">
                      Phone / WhatsApp
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      className="form-input"
                      placeholder="03XX-XXXXXXX (optional)"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor="contact-message" className="form-label">
                    Message <span className="form-required">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    className={`form-textarea ${errors.message ? 'has-error' : ''}`}
                    placeholder="How can we help your clinic?"
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                  />
                  {errors.message && <span className="form-error-msg">{errors.message}</span>}
                </div>

                <div className="form-submit-row">
                  <button type="submit" className="btn btn-primary btn-lg">
                    <Send size={17} aria-hidden="true" />
                    Send Message
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
