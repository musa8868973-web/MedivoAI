import { Link } from 'react-router-dom';
import {
  ArrowRight,
  MessageSquare,
  CalendarCheck,
  BellRing,
  UserCheck,
  ShieldCheck,
  Eye,
  HeartHandshake,
  Lock,
  PhoneMissed,
  Clock,
  CalendarX,
  Users,
  AlertCircle,
  Sparkles,
} from 'lucide-react';
import { WhatsAppDemo } from '../components/WhatsAppDemo';
import { AppointmentPreview } from '../components/AppointmentPreview';
import './HomePage.css';

const CLINIC_CHALLENGES = [
  {
    icon: PhoneMissed,
    title: 'Missed patient inquiries',
    detail: 'Messages arriving after clinic hours or during busy consultations go unanswered.',
  },
  {
    icon: Clock,
    title: 'Delayed responses',
    detail: 'Slow replies to routine timing, location, and doctor availability questions.',
  },
  {
    icon: CalendarX,
    title: 'Scheduling difficulties',
    detail: 'Manual coordination across registers and chat threads creates booking friction.',
  },
  {
    icon: AlertCircle,
    title: 'Missed appointments',
    detail: 'Patients forget upcoming visits when timely reminders are not sent.',
  },
  {
    icon: Users,
    title: 'Overburdened reception staff',
    detail: 'Front-desk teams spend hours typing repetitive replies instead of helping walk-ins.',
  },
];

const SOLUTION_BLOCKS = [
  {
    icon: MessageSquare,
    title: 'WhatsApp AI Receptionist',
    status: 'Core Pilot Focus',
    statusClass: 'badge-teal',
    description:
      'Responds to routine patient inquiries on WhatsApp in natural English, Urdu, and Roman Urdu with accurate clinic details.',
  },
  {
    icon: CalendarCheck,
    title: 'Intelligent Appointment Scheduling',
    status: 'In Development',
    statusClass: 'badge-navy',
    description:
      'Guides patients through available doctor slots, captures booking requests cleanly, and supports rescheduling.',
  },
  {
    icon: BellRing,
    title: 'Automated Patient Follow-ups',
    status: 'Planned Capability',
    statusClass: 'badge-planned',
    description:
      'Intended to send gentle appointment reminders before visits and polite post-visit check-in messages.',
  },
  {
    icon: UserCheck,
    title: 'Human Receptionist Handover',
    status: 'Core Design Principle',
    statusClass: 'badge-teal',
    description:
      'Transfers sensitive, urgent, or complex conversations smoothly to your clinic’s reception staff whenever a patient needs a real person.',
  },
];

const HOW_IT_WORKS = [
  {
    num: '01',
    title: 'Connect',
    description:
      'Configure your clinic timings, doctor schedules, and primary WhatsApp communication channel.',
  },
  {
    num: '02',
    title: 'Customize',
    description:
      'Adapt the AI receptionist’s tone, English/Roman Urdu responses, and human handover rules to your workflow.',
  },
  {
    num: '03',
    title: 'Simplify',
    description:
      'Manage patient communication and appointment requests more efficiently while keeping staff in control.',
  },
];

const TRUST_COMMITMENTS = [
  {
    icon: Lock,
    title: 'Responsible patient data handling',
    detail: 'Privacy-conscious handling limiting data access to clinic communication needs.',
  },
  {
    icon: HeartHandshake,
    title: 'Human-centred automation',
    detail: 'Built to assist clinic receptionists and doctors—never to replace human care.',
  },
  {
    icon: Eye,
    title: 'Transparent AI limitations',
    detail: 'Strictly an administrative assistant; never diagnoses, prescribes, or gives medical advice.',
  },
  {
    icon: ShieldCheck,
    title: 'Human receptionist accessibility',
    detail: 'Patients always have a clear, immediate option to reach a real person.',
  },
];

export function HomePage() {
  return (
    <>
      {/* 1. Trevolk-Inspired Architectural 2-Column Hero with Subtle Line-Grid */}
      <section className="tv-hero section-offwhite">
        <div className="tv-hero-grid-bg" aria-hidden="true" />
        <div className="container tv-hero-inner">
          <div className="tv-hero-copy">
            <span className="tv-eyebrow-pill">
              <Sparkles size={13} aria-hidden="true" />
              Healthcare AI for Private Clinics • Pakistan
            </span>
            <h1 className="tv-hero-title">
              Better Patient Communication. Easier Clinic Management.
            </h1>
            <p className="tv-hero-subtitle">
              MedivoAI helps private clinics simplify patient communication, appointment booking,
              and follow-ups through intelligent, human-centred automation.
            </p>
            <div className="tv-hero-actions">
              <Link to="/book-demo" className="btn btn-primary btn-lg">
                Book a Demo
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <Link to="/solutions" className="btn btn-outline btn-lg">
                Explore Solutions
              </Link>
            </div>
            <div className="tv-hero-meta">
              <span>Built for dental, dermatology &amp; physiotherapy clinics</span>
              <span className="tv-dot" aria-hidden="true">•</span>
              <span>English, Urdu &amp; Roman Urdu</span>
            </div>
          </div>

          <div className="tv-hero-demo">
            <WhatsAppDemo defaultScenario="english-booking" compact />
            <AppointmentPreview />
          </div>
        </div>
      </section>

      {/* 2. "At a Glance" — Everyday Clinic Challenges (Architectural Border Grid) */}
      <section className="section section-white" aria-labelledby="challenges-heading">
        <div className="container">
          <div className="tv-section-head">
            <div>
              <span className="eyebrow">The Everyday Challenge</span>
              <h2 id="challenges-heading" className="section-title">
                Why busy clinics lose patients before the first visit.
              </h2>
            </div>
            <p className="tv-section-head-note">
              Front-desk teams balance walk-ins, doctor schedules, and constant WhatsApp messages.
              Here is where time and patient trust are most often lost.
            </p>
          </div>

          <div className="tv-framed-grid">
            {CLINIC_CHALLENGES.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="tv-framed-cell">
                  <div className="tv-cell-icon" aria-hidden="true">
                    <Icon size={19} />
                  </div>
                  <h3 className="tv-cell-title">{item.title}</h3>
                  <p className="tv-cell-desc">{item.detail}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Solutions Overview (Structured 2x2 Architectural Cards) */}
      <section className="section section-offwhite" aria-labelledby="solutions-heading">
        <div className="container">
          <div className="tv-section-head">
            <div>
              <span className="eyebrow">Solutions Overview</span>
              <h2 id="solutions-heading" className="section-title">
                Focused automation built for clinic workflows.
              </h2>
            </div>
            <Link to="/solutions" className="btn btn-secondary">
              Explore WhatsApp AI Receptionist
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <div className="tv-solutions-grid">
            {SOLUTION_BLOCKS.map((sol) => {
              const Icon = sol.icon;
              return (
                <article key={sol.title} className="tv-solution-card">
                  <div className="tv-solution-top">
                    <div className="tv-solution-icon" aria-hidden="true">
                      <Icon size={20} />
                    </div>
                    <span className={`badge ${sol.statusClass}`}>{sol.status}</span>
                  </div>
                  <h3 className="tv-solution-title">{sol.title}</h3>
                  <p className="tv-solution-desc">{sol.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Interactive Product Demonstration (Roman Urdu + English + Handover) */}
      <section className="section section-white" aria-labelledby="demo-heading">
        <div className="container tv-demo-split">
          <div className="tv-demo-copy">
            <span className="eyebrow">Interactive Product Demonstration</span>
            <h2 id="demo-heading" className="section-title">
              Built for how patients actually message in Pakistan.
            </h2>
            <p className="section-subtitle">
              Test the conversation tabs to see how a patient can check clinic timings, ask about
              doctor availability, book an appointment in Roman Urdu, or escalate to a human
              receptionist.
            </p>
            <div className="tv-demo-disclosure">
              <strong>Product Demonstration:</strong> All clinic names, doctors, timings, and
              patient messages shown are fictional and for illustration only.
            </div>
          </div>

          <div>
            <WhatsAppDemo defaultScenario="roman-urdu" />
          </div>
        </div>
      </section>

      {/* 5. How It Works (Deep Navy Architectural Band) */}
      <section className="section section-navy" aria-labelledby="how-heading">
        <div className="container">
          <div className="tv-section-head">
            <div>
              <span className="eyebrow">How It Works</span>
              <h2 id="how-heading" className="section-title">
                From setup to daily clinic care in three steps.
              </h2>
            </div>
            <p className="tv-section-head-note-dark">
              Unlike providers who install a bot and leave, we work with your clinic to keep the
              system reliable.
            </p>
          </div>

          <div className="tv-steps-grid">
            {HOW_IT_WORKS.map((step) => (
              <div key={step.num} className="tv-step-card">
                <div className="tv-step-num">{step.num}</div>
                <h3 className="tv-step-title">{step.title}</h3>
                <p className="tv-step-desc">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Privacy, Security & Trust */}
      <section className="section section-white" aria-labelledby="trust-heading">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Privacy, Security &amp; Trust</span>
            <h2 id="trust-heading" className="section-title">
              Clear commitments without exaggerated claims.
            </h2>
          </div>

          <div className="tv-trust-grid">
            {TRUST_COMMITMENTS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="tv-trust-card">
                  <div className="tv-trust-icon" aria-hidden="true">
                    <Icon size={19} />
                  </div>
                  <h3 className="tv-trust-title">{item.title}</h3>
                  <p className="tv-trust-desc">{item.detail}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Pricing Approach & Early Access Programme */}
      <section className="section section-offwhite" aria-labelledby="pricing-heading">
        <div className="container tv-dual-panels">
          <div className="tv-panel-light">
            <span className="eyebrow">Pricing Approach</span>
            <h2 id="pricing-heading" className="tv-panel-title">
              Tailored to Your Clinic&apos;s Needs
            </h2>
            <p className="tv-panel-desc">
              We do not publish fixed pricing because clinic workflows vary. Pricing depends on
              your clinic&apos;s requirements, selected features, and usage.
            </p>
            <Link to="/contact?topic=quote" className="btn btn-secondary">
              Get a Custom Quote
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <div className="tv-panel-navy">
            <span className="eyebrow">Early Access Programme</span>
            <h2 className="tv-panel-title">Help Shape the Future of Clinic Care.</h2>
            <p className="tv-panel-desc">
              Register your clinic&apos;s interest in becoming an early pilot partner. A limited
              free pilot may be available, subject to product readiness, eligibility, and agreed
              terms.
            </p>
            <Link to="/book-demo" className="btn btn-primary">
              Apply for Early Pilot
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 8. Final Conversion Block */}
      <section className="section-sm section-white tv-final-cta">
        <div className="container tv-final-cta-inner">
          <div>
            <h2 className="tv-final-title">Let&apos;s Make Clinic Care Easier.</h2>
            <p className="tv-final-sub">
              Book an introductory walkthrough or request a custom quote for your clinic.
            </p>
          </div>
          <div className="tv-final-btns">
            <Link to="/book-demo" className="btn btn-primary btn-lg">
              Book a Demo
            </Link>
            <Link to="/contact?topic=quote" className="btn btn-outline btn-lg">
              Get a Custom Quote
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
