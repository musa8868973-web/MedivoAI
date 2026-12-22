import { Link } from 'react-router-dom';
import {
  ArrowRight,
  MessageCircle,
  Languages,
  Building2,
  CalendarClock,
  Bell,
  UserCheck,
  ShieldAlert,
} from 'lucide-react';
import { WhatsAppDemo } from '../components/WhatsAppDemo';
import { AppointmentPreview } from '../components/AppointmentPreview';
import './SolutionsPage.css';

const CAPABILITIES = [
  {
    id: 'whatsapp-receptionist',
    icon: MessageCircle,
    title: 'Natural Patient Conversations',
    status: 'Pilot Focus',
    description:
      'Patients message your clinic on WhatsApp just as they normally would. The assistant replies in a calm, polite tone without rigid menu trees.',
  },
  {
    id: 'multilingual',
    icon: Languages,
    title: 'English, Urdu & Roman Urdu Support',
    status: 'Pilot Focus',
    description:
      'Understands and responds in the way patients in Pakistan actually write—whether English, Roman Urdu, or Urdu script.',
  },
  {
    id: 'clinic-info',
    icon: Building2,
    title: 'Clinic-Specific Information',
    status: 'Pilot Focus',
    description:
      'Shares accurate details configured for your clinic: opening hours, branch address, doctor schedules, and standard consultation procedures.',
  },
  {
    id: 'appointment-scheduling',
    icon: CalendarClock,
    title: 'Appointment Booking & Rescheduling',
    status: 'In Development',
    description:
      'Helps patients request available slots, confirm bookings, or move an existing visit when their plans change.',
  },
  {
    id: 'patient-followups',
    icon: Bell,
    title: 'Appointment Reminders & Follow-ups',
    status: 'Planned Capability',
    description:
      'Intended to send timely pre-visit reminders and polite post-visit check-in messages so fewer appointments are forgotten.',
  },
  {
    id: 'human-handover',
    icon: UserCheck,
    title: 'Human Receptionist Handover',
    status: 'Core Requirement',
    description:
      'Whenever a patient asks for staff, has a sensitive question, or needs special assistance, the conversation hands over cleanly to your reception team.',
  },
];

const WORKFLOW_STAGES = [
  {
    step: '1',
    title: 'Patient sends a WhatsApp message',
    detail: 'Asks about timings, doctor availability, or requests an appointment in English or Roman Urdu.',
  },
  {
    step: '2',
    title: 'Clinic-verified response',
    detail: 'MedivoAI checks your clinic’s configured hours and schedule rules to reply clearly and politely.',
  },
  {
    step: '3',
    title: 'Booking logged or staff alerted',
    detail: 'Routine bookings are queued for confirmation; complex or clinical queries are routed to your receptionist.',
  },
];

export function SolutionsPage() {
  return (
    <>
      <section className="page-hero section-offwhite">
        <div className="container page-hero-grid">
          <div>
            <span className="eyebrow">Solutions • Flagship Product</span>
            <h1 className="page-hero-title">WhatsApp AI Receptionist</h1>
            <p className="page-hero-subtitle">
              A calm, dependable administrative assistant on WhatsApp—designed to help private
              clinics reply promptly, organize appointment requests, and give reception staff
              breathing room.
            </p>
            <div className="page-hero-actions">
              <Link to="/book-demo" className="btn btn-primary btn-lg">
                Book a Demo
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <Link to="/contact?topic=quote" className="btn btn-outline btn-lg">
                Get a Custom Quote
              </Link>
            </div>
          </div>

          <div className="medical-boundary-box" role="note" aria-label="Administrative scope notice">
            <div className="boundary-header">
              <ShieldAlert size={20} aria-hidden="true" />
              <span>Important Scope &amp; Safety Boundary</span>
            </div>
            <p>
              MedivoAI&apos;s WhatsApp AI Receptionist is strictly an{' '}
              <strong>administrative assistant</strong>. It does not diagnose medical conditions,
              prescribe medicines, interpret test results, or provide medical advice. Clinical
              questions are always directed to your qualified clinic staff.
            </p>
          </div>
        </div>
      </section>

      {/* Capabilities Grid */}
      <section className="section section-white" aria-labelledby="capabilities-heading">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Intended Capabilities</span>
            <h2 id="capabilities-heading" className="section-title">
              Built around what clinic owners and receptionists actually need.
            </h2>
            <p className="section-subtitle">
              No unnecessary technical complexity—just practical features that reduce missed calls
              and repetitive typing.
            </p>
          </div>

          <div className="capabilities-grid">
            {CAPABILITIES.map((cap) => {
              const Icon = cap.icon;
              return (
                <article key={cap.id} id={cap.id} className="capability-card">
                  <div className="capability-top">
                    <div className="capability-icon" aria-hidden="true">
                      <Icon size={20} />
                    </div>
                    <span className="badge badge-navy">{cap.status}</span>
                  </div>
                  <h3 className="capability-title">{cap.title}</h3>
                  <p className="capability-desc">{cap.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Workflow Diagram */}
      <section className="section section-offwhite" aria-labelledby="workflow-heading">
        <div className="container">
          <div className="section-header centered">
            <span className="eyebrow">Workflow Overview</span>
            <h2 id="workflow-heading" className="section-title">
              How a patient conversation flows
            </h2>
            <p className="section-subtitle">
              Every message follows clear rules set by your clinic, with a human receptionist
              always within reach.
            </p>
          </div>

          <div className="workflow-diagram" role="list">
            {WORKFLOW_STAGES.map((stage, idx) => (
              <div key={stage.step} className="workflow-node" role="listitem">
                <div className="workflow-step-badge">Step {stage.step}</div>
                <h3 className="workflow-node-title">{stage.title}</h3>
                <p className="workflow-node-desc">{stage.detail}</p>
                {idx < WORKFLOW_STAGES.length - 1 && (
                  <div className="workflow-connector" aria-hidden="true">
                    <ArrowRight size={18} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Interface Previews */}
      <section className="section section-white" aria-labelledby="previews-heading">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Interface Previews</span>
            <h2 id="previews-heading" className="section-title">
              Illustrative conversations and schedule overview
            </h2>
            <p className="section-subtitle">
              Preview how patient messages in English or Roman Urdu connect to your clinic&apos;s
              daily schedule. All names and clinic details shown below are fictional.
            </p>
          </div>

          <div className="previews-split">
            <WhatsAppDemo defaultScenario="english-booking" />
            <div className="previews-right-col">
              <AppointmentPreview />
              <div className="bilingual-note-card">
                <h3>Localization-Ready for Urdu &amp; International Clinics</h3>
                <p>
                  While English and Roman Urdu are primary for day-to-day clinic messaging in
                  Pakistan, MedivoAI is designed to support full Urdu script and future regional
                  languages as we grow.
                </p>
                <p className="urdu-text bilingual-sample" lang="ur">
                  مریضوں کی سہولت کے لیے اردو اور رومن اردو دونوں میں رہنمائی۔
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section section-navy" aria-labelledby="solutions-cta-heading">
        <div className="container solutions-cta-inner">
          <div>
            <h2 id="solutions-cta-heading" className="section-title">
              See how MedivoAI fits your clinic.
            </h2>
            <p className="section-subtitle">
              Book a calm, no-pressure walkthrough tailored to your clinic specialty and daily
              patient volume.
            </p>
          </div>
          <div className="solutions-cta-btns">
            <Link to="/book-demo" className="btn btn-primary btn-lg">
              Book a Demo
            </Link>
            <Link to="/contact?topic=quote" className="btn btn-outline-light btn-lg">
              Get a Custom Quote
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
