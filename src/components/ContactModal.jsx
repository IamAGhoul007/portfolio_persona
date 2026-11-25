import React, { useState, useRef } from 'react';
import { RESUME_DATA } from '../data/resumeData';
import { playPop, playChime } from '../utils/audio';
import { recordAchievementEvent } from '../utils/achievementBus';
import { X, Mail, Phone, MapPin, Send } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import {
  SakugaButton,
  SakugaInput,
  SakugaRadio,
  SakugaCheckbox,
  showSakugaToast,
} from './SakugaControls';

export function ContactModal({ isOpen, onClose }) {
  const [copiedField, setCopiedField] = useState(null);
  const [missionType, setMissionType] = useState('ai-sde');
  const [senderName, setSenderName] = useState('');
  const [messageText, setMessageText] = useState('');
  const [includeResume, setIncludeResume] = useState(true);
  const dispatchBtnRef = useRef(null);

  if (!isOpen) return null;

  const handleCopy = (text, fieldName) => {
    playChime();
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    showSakugaToast(fieldName === 'email' ? 'EMAIL COPIED!' : 'PHONE COPIED!');
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleDispatch = () => {
    playChime();
    const subjectMap = {
      'ai-sde': 'S.E.E.S. Mission // Full-Time AI & SDE Role',
      agentic: 'S.E.E.S. Mission // Agentic AI Architecture',
      collab: 'S.E.E.S. Mission // Engineering Collaboration',
    };
    const subject = encodeURIComponent(
      `${subjectMap[missionType] || 'Portfolio Inquiry'}${senderName ? ` — ${senderName}` : ''}`
    );
    const body = encodeURIComponent(
      `${messageText || 'Hi Aman, reaching out regarding an engineering opportunity.'}\n\nMission Vector: ${missionType.toUpperCase()}${
        includeResume ? '\n[Requested: Latest Resume Follow-up]' : ''
      }`
    );
    dispatchBtnRef.current?.done?.(1.8);
    showSakugaToast('TRANSMISSION PREPARED!');
    recordAchievementEvent('CONTACT_DISPATCHED');
    window.open(`mailto:${RESUME_DATA.email}?subject=${subject}&body=${body}`, '_self');
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-dialog"
        onClick={(e) => e.stopPropagation()}
        style={{ padding: '2rem', maxWidth: '580px' }}
      >
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.8rem', marginBottom: '1.25rem' }}>
          <div>
            <div className="p3-banner-title" style={{ fontSize: '1.05rem', padding: '0.15rem 0.8rem', marginBottom: '0.5rem' }}>
              <span>COMM LINK // S.E.E.S. TRANSMISSION</span>
            </div>
            <h3 style={{ fontSize: '2rem', color: 'var(--p3-white)', lineHeight: 1 }}>DIRECT CONTACT</h3>
            <p style={{ fontSize: '0.92rem', color: 'var(--p3-cyan)', fontFamily: 'var(--font-p3-tech)' }}>
              Open for full-time AI engineering, agentic architecture, and enterprise missions.
            </p>
          </div>

          <button
            onClick={() => {
              playPop();
              onClose();
            }}
            aria-label="Close modal"
            style={{
              width: '44px',
              height: '44px',
              flexShrink: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'var(--p3-bg-surface)',
              border: '2px solid var(--p3-border)',
              color: 'var(--p3-white)',
              cursor: 'pointer',
              transform: 'skewX(-8deg)',
              boxShadow: '3px 3px 0 #000',
            }}
          >
            <span style={{ transform: 'skewX(8deg)' }}><X size={18} /></span>
          </button>
        </div>

        {/* Contact Channels */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', marginBottom: '1.4rem' }}>
          {/* Email */}
          <div
            className="p3-card"
            style={{
              padding: '0.95rem 1rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '0.75rem',
              background: 'var(--p3-bg-surface)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', minWidth: 0 }}>
              <div
                style={{
                  width: '40px',
                  height: '40px',
                  flexShrink: 0,
                  background: 'rgba(0, 210, 255, 0.15)',
                  border: '1.5px solid var(--p3-cyan)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--p3-cyan)',
                  transform: 'skewX(-8deg)',
                }}
              >
                <span style={{ transform: 'skewX(8deg)' }}><Mail size={18} /></span>
              </div>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: '0.74rem', color: '#94A3B8', fontFamily: 'var(--font-p3-mono)' }}>SECURE EMAIL</div>
                <a
                  href={`mailto:${RESUME_DATA.email}`}
                  style={{ fontSize: '0.98rem', fontWeight: 700, color: '#FFF', fontFamily: 'var(--font-p3-tech)', overflowWrap: 'anywhere' }}
                >
                  {RESUME_DATA.email}
                </a>
              </div>
            </div>

            <SakugaButton
              size="sm"
              showDoneOnClick
              onClick={() => handleCopy(RESUME_DATA.email, 'email')}
            >
              <span>{copiedField === 'email' ? 'COPIED!' : 'COPY'}</span>
            </SakugaButton>
          </div>

          {/* Phone */}
          <div
            className="p3-card"
            style={{
              padding: '0.95rem 1rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '0.75rem',
              background: 'var(--p3-bg-surface)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
              <div
                style={{
                  width: '40px',
                  height: '40px',
                  flexShrink: 0,
                  background: 'rgba(255, 30, 68, 0.15)',
                  border: '1.5px solid var(--p3-crimson)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--p3-crimson)',
                  transform: 'skewX(-8deg)',
                }}
              >
                <span style={{ transform: 'skewX(8deg)' }}><Phone size={18} /></span>
              </div>
              <div>
                <div style={{ fontSize: '0.74rem', color: '#94A3B8', fontFamily: 'var(--font-p3-mono)' }}>VOICE / WHATSAPP</div>
                <a
                  href={`tel:${RESUME_DATA.phone}`}
                  style={{ fontSize: '0.98rem', fontWeight: 700, color: '#FFF', fontFamily: 'var(--font-p3-tech)' }}
                >
                  {RESUME_DATA.phone}
                </a>
              </div>
            </div>

            <SakugaButton
              size="sm"
              showDoneOnClick
              onClick={() => handleCopy(RESUME_DATA.phone, 'phone')}
            >
              <span>{copiedField === 'phone' ? 'COPIED!' : 'COPY'}</span>
            </SakugaButton>
          </div>

          {/* Location */}
          <div
            className="p3-card"
            style={{
              padding: '0.95rem 1rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.8rem',
              background: 'var(--p3-bg-surface)',
            }}
          >
            <div
              style={{
                width: '40px',
                height: '40px',
                flexShrink: 0,
                background: 'rgba(255, 230, 0, 0.15)',
                border: '1.5px solid var(--p3-gold)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--p3-gold)',
                transform: 'skewX(-8deg)',
              }}
            >
              <span style={{ transform: 'skewX(8deg)' }}><MapPin size={18} /></span>
            </div>
            <div>
              <div style={{ fontSize: '0.74rem', color: '#94A3B8', fontFamily: 'var(--font-p3-mono)' }}>OPERATIONAL BASE</div>
              <div style={{ fontSize: '0.95rem', fontWeight: 700, color: '#FFF' }}>
                {RESUME_DATA.location} (Hybrid / Remote / Relocation)
              </div>
            </div>
          </div>
        </div>

        {/* Interactive S.E.E.S. Quick Transmission Dispatch */}
        <div
          style={{
            background: 'rgba(5, 14, 42, 0.85)',
            border: '1.5px solid var(--p3-cyan)',
            padding: '1rem',
            marginBottom: '1.25rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.75rem',
          }}
        >
          <div style={{ fontFamily: 'var(--font-p3-mono)', fontSize: '0.76rem', color: 'var(--p3-cyan)', fontWeight: 700 }}>
            QUICK TRANSMISSION COMPOSER // DIRECT DISPATCH
          </div>

          <SakugaRadio
            label="Mission Type"
            horizontal
            value={missionType}
            options={[
              { value: 'ai-sde', label: 'AI / SDE Role' },
              { value: 'agentic', label: 'Agentic Architecture' },
              { value: 'collab', label: 'Collaboration' },
            ]}
            onChange={(v) => {
              playPop();
              setMissionType(v);
            }}
          />

          <SakugaInput
            value={senderName}
            onChange={setSenderName}
            label="Your Name or Organization"
            placeholder="Your Name / Organization..."
          />

          <SakugaInput
            value={messageText}
            onChange={setMessageText}
            onEnter={handleDispatch}
            label="Mission Brief"
            placeholder="Brief note (role, project, or timeline)..."
          />

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
            <SakugaCheckbox
              checked={includeResume}
              onChange={(val) => {
                playPop();
                setIncludeResume(val);
              }}
            >
              Request Resume PDF
            </SakugaCheckbox>

            <SakugaButton ref={dispatchBtnRef} size="sm" onClick={handleDispatch}>
              <Send size={15} />
              <span>TRANSMIT</span>
            </SakugaButton>
          </div>
        </div>

        {/* Social / Profiles */}
        <div className="p3-grid-2col">
          <a
            href={RESUME_DATA.linkedin}
            target="_blank"
            rel="noreferrer"
            onClick={() => playPop()}
            className="p3-btn p3-btn-secondary"
            style={{ textDecoration: 'none', fontSize: '1.1rem' }}
          >
            <LinkedinIcon size={18} color="#00D2FF" />
            <span>LINKEDIN</span>
          </a>

          <a
            href={RESUME_DATA.github}
            target="_blank"
            rel="noreferrer"
            onClick={() => playPop()}
            className="p3-btn p3-btn-secondary"
            style={{ textDecoration: 'none', fontSize: '1.1rem' }}
          >
            <GithubIcon size={18} />
            <span>GITHUB</span>
          </a>
        </div>
      </div>
    </div>
  );
}
