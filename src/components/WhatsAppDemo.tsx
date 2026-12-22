import { useState } from 'react';
import { CheckCheck, UserCheck, ShieldAlert } from 'lucide-react';
import './WhatsAppDemo.css';

export type DemoScenarioId = 'english-booking' | 'roman-urdu' | 'human-handover';

interface ChatMessage {
  id: string;
  sender: 'patient' | 'ai' | 'system';
  text: string;
  urduText?: string;
  time: string;
}

interface Scenario {
  id: DemoScenarioId;
  label: string;
  clinicName: string;
  subtitle: string;
  messages: ChatMessage[];
}

const SCENARIOS: Scenario[] = [
  {
    id: 'english-booking',
    label: 'English • Booking',
    clinicName: 'Al-Noor Dental Care (Demo)',
    subtitle: 'Automated Receptionist • Demo Conversation',
    messages: [
      {
        id: '1',
        sender: 'patient',
        text: 'Assalam-o-Alaikum. What are your clinic timings today, and is Dr. Sana available?',
        time: '10:14 AM',
      },
      {
        id: '2',
        sender: 'ai',
        text: 'Wa Alaikum Assalam! Al-Noor Dental Care is open today from 11:00 AM to 8:00 PM. Dr. Sana is available between 2:00 PM and 6:00 PM. Would you like me to book an appointment slot?',
        time: '10:14 AM',
      },
      {
        id: '3',
        sender: 'patient',
        text: 'Yes please, 4:30 PM works for me. Name is Hamza Raza.',
        time: '10:15 AM',
      },
      {
        id: '4',
        sender: 'ai',
        text: 'Your appointment request with Dr. Sana is confirmed for today at 4:30 PM under Hamza Raza. You will receive a gentle reminder 2 hours before your visit. Reply "Staff" anytime if you wish to speak with our receptionist.',
        time: '10:15 AM',
      },
    ],
  },
  {
    id: 'roman-urdu',
    label: 'Roman Urdu • Local',
    clinicName: 'Safa Skin & Derma Clinic (Demo)',
    subtitle: 'Roman Urdu Support • Demo Conversation',
    messages: [
      {
        id: '1',
        sender: 'patient',
        text: 'Salam, kya aaj shaam ko Dr. Bilal available hain? Mujhe appointment chahiye.',
        time: '02:08 PM',
      },
      {
        id: '2',
        sender: 'ai',
        text: 'Wa Alaikum Assalam! Jee haan, Dr. Bilal aaj shaam 5:00 PM se 8:30 PM tak available hain. Aaj 6:00 PM aur 7:15 PM ke slots khali hain. Aap kaunsa waqt book karna chahenge?',
        time: '02:08 PM',
      },
      {
        id: '3',
        sender: 'patient',
        text: '6:00 PM theek hai. Mera naam Ayesha Siddiqui hai.',
        time: '02:09 PM',
      },
      {
        id: '4',
        sender: 'ai',
        text: 'Shukriya Ayesha! Aap ki appointment Dr. Bilal ke saath aaj shaam 6:00 PM ke liye confirm ho gayi hai. Agar aap hamare reception staff se baat karna chahein to "Staff" likh kar bhej dein.',
        urduText: 'آپ کی اپوائنٹمنٹ شام 6:00 بجے کے لیے بک ہو گئی ہے۔',
        time: '02:09 PM',
      },
    ],
  },
  {
    id: 'human-handover',
    label: 'Human Handover',
    clinicName: 'CarePlus Physiotherapy (Demo)',
    subtitle: 'Receptionist Escalation • Demo Conversation',
    messages: [
      {
        id: '1',
        sender: 'patient',
        text: 'I need to reschedule my mother’s post-surgery physiotherapy session and ask about home visit charges.',
        time: '11:40 AM',
      },
      {
        id: '2',
        sender: 'ai',
        text: 'I can help connect you directly with our clinic receptionist so they can check home-visit availability and update your mother’s schedule accurately.',
        time: '11:40 AM',
      },
      {
        id: '3',
        sender: 'system',
        text: 'Conversation handed over to Clinic Receptionist (Desk Staff notified with summary)',
        time: '11:41 AM',
      },
      {
        id: '4',
        sender: 'ai',
        text: 'Hello, this is Zainab from CarePlus reception desk. I have your request here — let me check our afternoon therapist availability for your home visit.',
        time: '11:42 AM',
      },
    ],
  },
];

interface WhatsAppDemoProps {
  defaultScenario?: DemoScenarioId;
  compact?: boolean;
}

export function WhatsAppDemo({
  defaultScenario = 'english-booking',
  compact = false,
}: WhatsAppDemoProps) {
  const [activeId, setActiveId] = useState<DemoScenarioId>(defaultScenario);
  const scenario = SCENARIOS.find((s) => s.id === activeId) ?? SCENARIOS[0];

  return (
    <div className={`wa-demo-wrapper ${compact ? 'is-compact' : ''}`}>
      <div className="wa-demo-tabs" role="tablist" aria-label="Product demonstration scenarios">
        {SCENARIOS.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={item.id === activeId}
            className={`wa-demo-tab ${item.id === activeId ? 'active' : ''}`}
            onClick={() => setActiveId(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="wa-phone-frame">
        <div className="wa-header">
          <div className="wa-header-left">
            <img
              src="/brand/medivoai-avatar.svg"
              alt="MedivoAI Assistant"
              className="wa-avatar"
              width={36}
              height={36}
            />
            <div>
              <div className="wa-clinic-name">{scenario.clinicName}</div>
              <div className="wa-clinic-sub">{scenario.subtitle}</div>
            </div>
          </div>
          <span className="badge badge-demo">Demo</span>
        </div>

        <div className="wa-chat-body" aria-live="polite">
          <div className="wa-date-pill">Illustrative Preview • Fictional Data</div>
          {scenario.messages.map((msg) => {
            if (msg.sender === 'system') {
              return (
                <div key={msg.id} className="wa-system-notice">
                  <UserCheck size={14} aria-hidden="true" />
                  <span>{msg.text}</span>
                </div>
              );
            }
            return (
              <div
                key={msg.id}
                className={`wa-bubble ${msg.sender === 'patient' ? 'wa-bubble-in' : 'wa-bubble-out'}`}
              >
                <p>{msg.text}</p>
                {msg.urduText && (
                  <p className="urdu-text wa-urdu-line" lang="ur">
                    {msg.urduText}
                  </p>
                )}
                <div className="wa-meta">
                  <span>{msg.time}</span>
                  {msg.sender === 'ai' && <CheckCheck size={14} className="wa-ticks" />}
                </div>
              </div>
            );
          })}
        </div>

        <div className="wa-footer-disclaimer">
          <ShieldAlert size={14} aria-hidden="true" />
          <span>
            Administrative assistant only — does not diagnose or provide medical advice.
          </span>
        </div>
      </div>
    </div>
  );
}
