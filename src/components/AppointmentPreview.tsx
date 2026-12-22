import { Calendar, Clock, UserCheck, Bell } from 'lucide-react';
import './AppointmentPreview.css';

interface SlotItem {
  time: string;
  patient: string;
  doctor: string;
  type: string;
  status: 'Confirmed' | 'Reminder Sent' | 'Handover';
}

const FICTIONAL_SLOTS: SlotItem[] = [
  {
    time: '04:00 PM',
    patient: 'Sanaullah Khan',
    doctor: 'Dr. Sana (Dental)',
    type: 'Routine Checkup',
    status: 'Reminder Sent',
  },
  {
    time: '04:30 PM',
    patient: 'Hamza Raza',
    doctor: 'Dr. Sana (Dental)',
    type: 'Consultation',
    status: 'Confirmed',
  },
  {
    time: '05:15 PM',
    patient: 'Ayesha Siddiqui',
    doctor: 'Dr. Bilal (Derma)',
    type: 'Follow-up Visit',
    status: 'Confirmed',
  },
  {
    time: '06:00 PM',
    patient: 'Home Visit Query',
    doctor: 'Reception Desk',
    type: 'Staff Follow-up',
    status: 'Handover',
  },
];

export function AppointmentPreview() {
  return (
    <div className="appt-preview-card" aria-label="Appointment management concept preview">
      <div className="appt-preview-header">
        <div className="appt-preview-title-wrap">
          <Calendar size={16} className="appt-icon-teal" aria-hidden="true" />
          <div>
            <div className="appt-preview-title">Clinic Schedule Overview</div>
            <div className="appt-preview-sub">Concept Preview • Fictional Data</div>
          </div>
        </div>
        <span className="badge badge-teal">Concept UI</span>
      </div>

      <div className="appt-list">
        {FICTIONAL_SLOTS.map((slot) => (
          <div key={`${slot.time}-${slot.patient}`} className="appt-row">
            <div className="appt-time">
              <Clock size={13} aria-hidden="true" />
              <span>{slot.time}</span>
            </div>
            <div className="appt-info">
              <div className="appt-patient">{slot.patient}</div>
              <div className="appt-detail">
                {slot.doctor} &middot; {slot.type}
              </div>
            </div>
            <span
              className={`appt-status ${
                slot.status === 'Confirmed'
                  ? 'status-confirmed'
                  : slot.status === 'Reminder Sent'
                    ? 'status-reminder'
                    : 'status-handover'
              }`}
            >
              {slot.status === 'Reminder Sent' && <Bell size={11} aria-hidden="true" />}
              {slot.status === 'Handover' && <UserCheck size={11} aria-hidden="true" />}
              {slot.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
