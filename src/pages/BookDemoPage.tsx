import { useState, type FormEvent } from 'react';
import { ShieldCheck, CheckCircle2, Calendar } from 'lucide-react';
import './FormPages.css';

interface DemoFormState {
  fullName: string;
  clinicName: string;
  clinicType: string;
  city: string;
  email: string;
  phone: string;
  preferredTime: string;
  requirements: string;
}

const INITIAL_STATE: DemoFormState = {
  fullName: '',
  clinicName: '',
  clinicType: '',
  city: '',
  email: '',
  phone: '',
  preferredTime: '',
  requirements: '',
};

export function BookDemoPage() {
  const [form, setForm] = useState<DemoFormState>(INITIAL_STATE);
  const [errors, setErrors] = useState<Partial<Record<keyof DemoFormState, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): boolean => {
    const next: Partial<Record<keyof DemoFormState, string>> = {};
    if (!form.fullName.trim()) next.fullName = 'Please enter your full name.';
    if (!form.clinicName.trim()) next.clinicName = 'Please enter your clinic name.';
    if (!form.clinicType) next.clinicType = 'Please select your clinic type.';
    if (!form.city.trim()) next.city = 'Please enter your city.';
    if (!form.email.trim() || !form.email.includes('@')) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.phone.trim()) next.phone = 'Please enter a phone or WhatsApp number.';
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
          <span className="eyebrow">Book a Demo</span>
          <h1 className="form-page-title">See MedivoAI in Action for Your Clinic</h1>
          <p className="form-page-subtitle">
            Schedule an introductory walkthrough tailored to your clinic&apos;s specialty, patient
            communication flow, and front-desk team.
          </p>
        </div>
      </section>

      <section className="section section-white">
        <div className="container form-layout-grid">
          <div className="info-stack">
            <div className="info-card">
              <h2 className="info-card-title">What to expect in your introductory demo</h2>
              <ul className="expect-list">
                <li>
                  <strong>15–20 minute guided walkthrough:</strong> Review how the WhatsApp AI
                  receptionist handles patient timings, doctor availability, and appointment
                  requests.
                </li>
                <li>
                  <strong>English &amp; Roman Urdu preview:</strong> See how local-language patient
                  conversations work in practice.
                </li>
                <li>
                  <strong>Workflow fit discussion:</strong> Discuss your clinic&apos;s daily
                  enquiry volume and human receptionist handover preferences.
                </li>
                <li>
                  <strong>Early pilot programme details:</strong> Learn about eligibility for our
                  early-access pilot, subject to product readiness and agreed terms.
                </li>
              </ul>
            </div>

            <div className="privacy-notice-box" role="note">
              <div className="privacy-notice-head">
                <ShieldCheck size={18} aria-hidden="true" />
                <span>Privacy Notice — No Patient Data</span>
              </div>
              <p>
                We collect only your business and clinic contact details to arrange your
                demonstration. Please <strong>do not submit any patient names, phone numbers, or
                medical information</strong> in this form.
              </p>
            </div>
          </div>

          <div>
            {submitted ? (
              <div className="form-success-panel" role="status">
                <div className="form-success-icon" aria-hidden="true">
                  <CheckCircle2 size={24} />
                </div>
                <h2>Demo Request Received</h2>
                <p>
                  Thank you, <strong>{form.fullName}</strong>. We have recorded your demo enquiry
                  for <strong>{form.clinicName}</strong> ({form.city}).
                </p>
                <p>
                  <em>Note:</em> This interactive website preview validates and captures your
                  enquiry locally; connect your backend or email endpoint before production launch.
                </p>
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => {
                    setForm(INITIAL_STATE);
                    setSubmitted(false);
                  }}
                >
                  Submit Another Request
                </button>
              </div>
            ) : (
              <form className="form-card" onSubmit={handleSubmit} noValidate>
                <h2 className="form-card-title">Request an Introductory Demo</h2>
                <p className="form-card-sub">
                  Fields marked with <span className="form-required">*</span> are required.
                </p>

                <div className="form-grid-2">
                  <div className="form-field">
                    <label htmlFor="demo-full-name" className="form-label">
                      Full Name <span className="form-required">*</span>
                    </label>
                    <input
                      id="demo-full-name"
                      type="text"
                      className={`form-input ${errors.fullName ? 'has-error' : ''}`}
                      placeholder="e.g. Dr. Tariq Mahmood"
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    />
                    {errors.fullName && <span className="form-error-msg">{errors.fullName}</span>}
                  </div>

                  <div className="form-field">
                    <label htmlFor="demo-clinic-name" className="form-label">
                      Clinic Name <span className="form-required">*</span>
                    </label>
                    <input
                      id="demo-clinic-name"
                      type="text"
                      className={`form-input ${errors.clinicName ? 'has-error' : ''}`}
                      placeholder="e.g. Crescent Dental Clinic"
                      value={form.clinicName}
                      onChange={(e) => setForm({ ...form, clinicName: e.target.value })}
                    />
                    {errors.clinicName && (
                      <span className="form-error-msg">{errors.clinicName}</span>
                    )}
                  </div>
                </div>

                <div className="form-grid-2">
                  <div className="form-field">
                    <label htmlFor="demo-clinic-type" className="form-label">
                      Clinic Type <span className="form-required">*</span>
                    </label>
                    <select
                      id="demo-clinic-type"
                      className={`form-select ${errors.clinicType ? 'has-error' : ''}`}
                      value={form.clinicType}
                      onChange={(e) => setForm({ ...form, clinicType: e.target.value })}
                    >
                      <option value="">Select clinic specialty</option>
                      <option value="Dental Clinic">Dental Clinic</option>
                      <option value="Dermatology / Skin Clinic">Dermatology / Skin Clinic</option>
                      <option value="Physiotherapy Clinic">Physiotherapy Clinic</option>
                      <option value="General / Multi-specialty Clinic">
                        General / Multi-specialty Clinic
                      </option>
                      <option value="Other Private Clinic">Other Private Clinic</option>
                    </select>
                    {errors.clinicType && (
                      <span className="form-error-msg">{errors.clinicType}</span>
                    )}
                  </div>

                  <div className="form-field">
                    <label htmlFor="demo-city" className="form-label">
                      City <span className="form-required">*</span>
                    </label>
                    <input
                      id="demo-city"
                      type="text"
                      className={`form-input ${errors.city ? 'has-error' : ''}`}
                      placeholder="e.g. Lahore, Karachi, Islamabad"
                      value={form.city}
                      onChange={(e) => setForm({ ...form, city: e.target.value })}
                    />
                    {errors.city && <span className="form-error-msg">{errors.city}</span>}
                  </div>
                </div>

                <div className="form-grid-2">
                  <div className="form-field">
                    <label htmlFor="demo-email" className="form-label">
                      Email Address <span className="form-required">*</span>
                    </label>
                    <input
                      id="demo-email"
                      type="email"
                      className={`form-input ${errors.email ? 'has-error' : ''}`}
                      placeholder="name@clinic.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                    />
                    {errors.email && <span className="form-error-msg">{errors.email}</span>}
                  </div>

                  <div className="form-field">
                    <label htmlFor="demo-phone" className="form-label">
                      Phone or WhatsApp Number <span className="form-required">*</span>
                    </label>
                    <input
                      id="demo-phone"
                      type="tel"
                      className={`form-input ${errors.phone ? 'has-error' : ''}`}
                      placeholder="03XX-XXXXXXX"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    />
                    {errors.phone && <span className="form-error-msg">{errors.phone}</span>}
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor="demo-time" className="form-label">
                    Preferred Demo Time
                  </label>
                  <select
                    id="demo-time"
                    className="form-select"
                    value={form.preferredTime}
                    onChange={(e) => setForm({ ...form, preferredTime: e.target.value })}
                  >
                    <option value="">Select a preferred time window (PKT)</option>
                    <option value="Morning (10:00 AM - 1:00 PM)">Morning (10:00 AM - 1:00 PM)</option>
                    <option value="Afternoon (1:00 PM - 5:00 PM)">Afternoon (1:00 PM - 5:00 PM)</option>
                    <option value="Evening (5:00 PM - 8:00 PM)">Evening (5:00 PM - 8:00 PM)</option>
                  </select>
                </div>

                <div className="form-field">
                  <label htmlFor="demo-requirements" className="form-label">
                    Additional Requirements
                  </label>
                  <textarea
                    id="demo-requirements"
                    className="form-textarea"
                    placeholder="Share your clinic's communication goals, number of doctors, or interest in our early pilot programme (no patient details)."
                    value={form.requirements}
                    onChange={(e) => setForm({ ...form, requirements: e.target.value })}
                  />
                </div>

                <div className="form-submit-row">
                  <button type="submit" className="btn btn-primary btn-lg">
                    <Calendar size={18} aria-hidden="true" />
                    Request Demo
                  </button>
                  <span className="form-footnote">
                    By submitting, you confirm that no patient medical data is included.
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
