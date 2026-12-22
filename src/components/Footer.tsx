import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, MessageSquare, MapPin, X } from 'lucide-react';
import './Footer.css';

type LegalDoc = 'privacy' | 'terms' | null;

export function Footer() {
  const [legalDoc, setLegalDoc] = useState<LegalDoc>(null);

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand-col">
          <Link to="/" className="footer-logo-link" aria-label="MedivoAI Home">
            <img
              src="/brand/medivoai-logo-all-white.svg"
              alt="MedivoAI"
              className="footer-logo-img"
              width={148}
              height={27}
            />
          </Link>
          <p className="footer-tagline">Clinic Care, Made Easier.</p>
          <p className="footer-desc">
            Human-centred AI communication and appointment workflows designed for private clinics,
            starting in Pakistan.
          </p>
        </div>

        <div className="footer-col">
          <h3 className="footer-heading">Navigation</h3>
          <ul className="footer-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/solutions">Solutions</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/book-demo">Book a Demo</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h3 className="footer-heading">Solutions</h3>
          <ul className="footer-links">
            <li><Link to="/solutions#whatsapp-receptionist">WhatsApp AI Receptionist</Link></li>
            <li><Link to="/solutions#appointment-scheduling">Appointment Scheduling</Link></li>
            <li><Link to="/solutions#patient-followups">Patient Follow-ups</Link></li>
            <li><Link to="/solutions#human-handover">Human Handover</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h3 className="footer-heading">Contact &amp; Channels</h3>
          <ul className="footer-contact-list">
            <li>
              <Mail size={15} aria-hidden="true" />
              <span>[Email placeholder — to be added]</span>
            </li>
            <li>
              <MessageSquare size={15} aria-hidden="true" />
              <span>[WhatsApp Business — to be added]</span>
            </li>
            <li>
              <MapPin size={15} aria-hidden="true" />
              <span>Pakistan (Early Pilot Phase)</span>
            </li>
          </ul>
          <div className="footer-social-placeholder">
            <span className="footer-social-label">Social profiles:</span>
            <span className="footer-placeholder-note">
              LinkedIn &amp; Instagram links (coming soon)
            </span>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p className="footer-copyright">
            &copy; {new Date().getFullYear()} MedivoAI. All rights reserved.
          </p>
          <div className="footer-legal-links">
            <button
              type="button"
              className="footer-legal-btn"
              onClick={() => setLegalDoc('privacy')}
            >
              Privacy Policy
            </button>
            <button
              type="button"
              className="footer-legal-btn"
              onClick={() => setLegalDoc('terms')}
            >
              Terms of Service
            </button>
          </div>
        </div>
      </div>

      {legalDoc && (
        <div
          className="legal-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
        >
          <div className="legal-modal">
            <div className="legal-modal-header">
              <h2 id="legal-modal-title">
                {legalDoc === 'privacy' ? 'Privacy Policy (Summary)' : 'Terms of Service (Summary)'}
              </h2>
              <button
                type="button"
                className="legal-modal-close"
                aria-label="Close dialog"
                onClick={() => setLegalDoc(null)}
              >
                <X size={20} />
              </button>
            </div>
            <div className="legal-modal-body">
              {legalDoc === 'privacy' ? (
                <>
                  <p>
                    MedivoAI respects the privacy of clinic owners, staff, and patients. Forms on
                    this website collect only business contact and clinic enquiry details needed to
                    respond to demo requests, custom quotes, or partnership enquiries.
                  </p>
                  <p>
                    Please do not submit patient medical records, diagnoses, or sensitive patient
                    information through this marketing website.
                  </p>
                  <p>
                    We do not sell or share enquiry details with third parties for unrelated
                    marketing. Full legal policy documentation will be published prior to commercial
                    deployment.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    This website provides information about MedivoAI&apos;s emerging healthcare
                    communication solutions and early-access pilot programme.
                  </p>
                  <p>
                    Product demonstrations and interface previews shown on this site use fictional
                    clinic and patient data for illustrative purposes.
                  </p>
                  <p>
                    MedivoAI is designed strictly as an administrative communication assistant and
                    does not provide medical advice, clinical diagnosis, or treatment
                    recommendations.
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
