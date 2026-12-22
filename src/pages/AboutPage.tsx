import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Minimize2, Eye, HeartHandshake } from 'lucide-react';
import './AboutPage.css';

const CORE_VALUES = [
  {
    icon: ShieldCheck,
    title: 'Trust',
    description:
      'We protect patient data and handle it with the highest level of care and responsibility.',
  },
  {
    icon: Minimize2,
    title: 'Simplicity',
    description:
      'We build solutions that clinic staff can understand and operate with ease.',
  },
  {
    icon: Eye,
    title: 'Integrity',
    description:
      'We communicate our results and limitations honestly and transparently.',
  },
  {
    icon: HeartHandshake,
    title: 'Human-Centred Care',
    description:
      'We ensure that patients can reach a real person whenever they need one.',
  },
];

const TEAM_MEMBERS = [
  {
    name: 'Muhammad Musa',
    initials: 'MM',
    note: 'MedivoAI Team',
  },
  {
    name: 'Abdul Ahad',
    initials: 'AA',
    note: 'MedivoAI Team',
  },
];

export function AboutPage() {
  return (
    <>
      <section className="about-hero section-offwhite">
        <div className="container about-hero-inner">
          <span className="eyebrow">About MedivoAI</span>
          <h1 className="about-hero-title">
            Technology shaped by a personal connection to healthcare.
          </h1>
          <p className="about-hero-subtitle">
            We are an emerging healthcare technology startup in Pakistan, focused on helping
            small and medium-sized private clinics communicate with patients clearly, calmly, and
            dependably.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="section section-white" aria-labelledby="story-heading">
        <div className="container story-grid">
          <div className="story-heading-col">
            <span className="eyebrow">Our Story</span>
            <h2 id="story-heading" className="section-title">
              From aspiring to study medicine to building AI for clinics.
            </h2>
          </div>

          <div className="story-body-col">
            <p>
              MedivoAI began with a personal connection to medicine. Our founder studied biology
              through Grade 12 and hoped to pursue an MBBS. The journey later turned towards
              technology and a BS in Artificial Intelligence, but the wish to serve through
              healthcare remained.
            </p>
            <p>
              We believe Pakistan&apos;s health sector deserves to progress towards the standards
              seen in developed countries. MedivoAI is our contribution, starting with a practical
              step: helping small private clinics respond to patients on time, manage appointments,
              and follow up with care.
            </p>
            <blockquote className="story-quote">
              &ldquo;Human beings are meant to feel and ease the pain of others.&rdquo;
            </blockquote>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="section section-offwhite" aria-labelledby="vm-heading">
        <div className="container">
          <h2 id="vm-heading" className="sr-only">
            Vision and Mission
          </h2>
          <div className="vm-grid">
            <div className="vm-card">
              <span className="eyebrow">Our Vision</span>
              <h3 className="vm-title">
                A trusted AI partner for private clinics, starting in Pakistan.
              </h3>
              <p className="vm-desc">
                To become the most trusted AI partner for small clinics, beginning in Pakistan and
                expanding worldwide, enabling them to deliver a standard of service comparable to
                that of major hospitals.
              </p>
            </div>

            <div className="vm-card vm-card-navy">
              <span className="eyebrow">Our Mission</span>
              <h3 className="vm-title">
                Simple, affordable automation with human support always in reach.
              </h3>
              <p className="vm-desc">
                To provide private clinics with simple and affordable AI solutions that manage
                patient messaging, appointment booking, and follow-ups, while safeguarding patient
                data and ensuring timely human support.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="section section-white" aria-labelledby="values-heading">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Our Core Values</span>
            <h2 id="values-heading" className="section-title">
              Principles that guide every decision we make.
            </h2>
          </div>

          <div className="values-grid">
            {CORE_VALUES.map((val) => {
              const Icon = val.icon;
              return (
                <div key={val.title} className="value-item">
                  <div className="value-icon" aria-hidden="true">
                    <Icon size={20} />
                  </div>
                  <h3 className="value-title">{val.title}</h3>
                  <p className="value-desc">{val.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Team */}
      <section className="section section-offwhite" aria-labelledby="team-heading">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Our Team</span>
            <h2 id="team-heading" className="section-title">
              The people behind MedivoAI
            </h2>
            <p className="section-subtitle">
              We are an early-stage team committed to building practical, honest healthcare
              software in close partnership with clinic owners.
            </p>
          </div>

          <div className="team-grid">
            {TEAM_MEMBERS.map((member) => (
              <div key={member.name} className="team-card">
                <div className="team-monogram" aria-hidden="true">
                  {member.initials}
                </div>
                <div>
                  <h3 className="team-name">{member.name}</h3>
                  <p className="team-note">{member.note}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section section-white about-cta-band">
        <div className="container about-cta-inner">
          <div>
            <h2 className="section-title">Interested in partnering with us early?</h2>
            <p className="section-subtitle">
              Book an introductory demo or reach out to discuss how MedivoAI can support your
              clinic.
            </p>
          </div>
          <div className="about-cta-actions">
            <Link to="/book-demo" className="btn btn-primary btn-lg">
              Book a Demo
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <Link to="/contact" className="btn btn-outline btn-lg">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
