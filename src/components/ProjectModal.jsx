import React, { useState, useRef, useEffect } from 'react';
import { X, Play, RefreshCw, Send, Activity, ArrowRight } from 'lucide-react';
import { playPop, playBoop, playChime } from '../utils/audio';
import { recordAchievementEvent } from '../utils/achievementBus';
import {
  SakugaButton,
  SakugaSlider,
  SakugaToggle,
  SakugaInput,
  SakugaProgress,
  SakugaCheckbox,
  showSakugaToast,
} from './SakugaControls';
import { HudAreaChart, TargetingUI } from './TwentyFirstUI';

export function ProjectModal({ project, allProjects = [], onSelectProject, onClose }) {
  useEffect(() => {
    if (project?.demoType) {
      recordAchievementEvent('SIM_LAUNCHED', project.demoType);
    }
  }, [project?.demoType]);

  if (!project) return null;

  const projectTabs = allProjects.map((p) => ({
    value: p.id,
    label:
      p.demoType === 'ecommerce'
        ? 'ECOMMERCE AGENT'
        : p.demoType === 'telecom'
        ? 'TELECOM RADAR'
        : 'SENTIMENT NLP',
  }));

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-dialog"
        onClick={(e) => e.stopPropagation()}
        style={{ padding: '2rem' }}
      >
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', marginBottom: '1rem' }}>
          <div style={{ minWidth: 0 }}>
            <div className="p3-banner-title" style={{ fontSize: '1.05rem', padding: '0.15rem 0.8rem', marginBottom: '0.5rem' }}>
              <span>TACTICAL SIMULATION BENCH // VERIFIED</span>
            </div>
            <h3 style={{ fontSize: 'clamp(1.5rem, 4vw, 2rem)', color: 'var(--p3-white)', lineHeight: 1.05 }}>
              {project.title}
            </h3>
            <p style={{ fontSize: '0.96rem', color: 'var(--p3-cyan)', fontFamily: 'var(--font-p3-tech)', marginTop: '0.2rem' }}>
              {project.subtitle}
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
            <span style={{ transform: 'skewX(8deg)' }}><X size={20} /></span>
          </button>
        </div>

        {/* Cross-Simulator Slanted P3 Switcher */}
        {projectTabs.length > 1 && onSelectProject && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginBottom: '1.2rem' }}>
            {projectTabs.map((tab) => {
              const isAct = tab.value === project.id;
              return (
                <button
                  key={tab.value}
                  type="button"
                  onClick={() => {
                    const nextProj = allProjects.find((p) => p.id === tab.value);
                    if (nextProj && !isAct) {
                      playPop();
                      onSelectProject(nextProj);
                    }
                  }}
                  style={{
                    padding: '0.35rem 0.9rem',
                    minHeight: '36px',
                    background: isAct ? 'var(--p3-cyan)' : 'rgba(5, 12, 34, 0.75)',
                    color: isAct ? '#050814' : '#CBD5E1',
                    border: isAct ? '1.5px solid #FFFFFF' : '1px solid var(--p3-border)',
                    fontFamily: 'var(--font-p3-tech)',
                    fontSize: '0.84rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    transform: 'skewX(-8deg)',
                    boxShadow: isAct ? '3px 3px 0 #000' : 'none',
                  }}
                >
                  <span style={{ display: 'inline-block', transform: 'skewX(8deg)' }}>{tab.label}</span>
                </button>
              );
            })}
          </div>
        )}

        {/* Dynamic Simulator based on demoType */}
        {project.demoType === 'ecommerce' && <EcommerceSimulator />}
        {project.demoType === 'telecom' && <TelecomSimulator />}
        {project.demoType === 'sentiment' && <SentimentSimulator />}

        {/* Footer info */}
        <div
          style={{
            marginTop: '1.5rem',
            paddingTop: '1rem',
            borderTop: '2px solid var(--p3-border)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '0.6rem',
            fontSize: '0.85rem',
            fontFamily: 'var(--font-p3-mono)',
            color: '#64748B',
          }}
        >
          <span>S.E.E.S. PRODUCTION ARCHITECTURE</span>
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            onClick={() => playPop()}
            style={{
              color: 'var(--p3-cyan)',
              fontWeight: 700,
              textDecoration: 'underline',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.3rem',
              minHeight: '36px',
            }}
          >
            REPOSITORY LINK <ArrowRight size={14} />
          </a>
        </div>
      </div>
    </div>
  );
}

// -------------------------------------------------------------
// 1. ECOMMERCE BOT (LANGGRAPH & HITL) SIMULATOR
// -------------------------------------------------------------
function EcommerceSimulator() {
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: "TACTICAL SUPPORT TERMINAL ENGAGED. LangGraph state machine standing by. Choose a test scenario or transmit custom query.",
      node: 'InitializationNode',
    },
  ]);
  const [inputVal, setInputVal] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [hitlArmed, setHitlArmed] = useState(true);
  const sendBtnRef = useRef(null);

  const simulateQuery = (queryText) => {
    playBoop();
    const userMsg = { sender: 'user', text: queryText };
    setMessages((prev) => [...prev, userMsg]);
    setIsProcessing(true);

    setTimeout(() => {
      let botResponse = '';
      let nodeName = 'LangGraphAgentNode';

      const lower = queryText.toLowerCase();
      if (lower.includes('refund') || lower.includes('human') || lower.includes('supervisor')) {
        if (hitlArmed) {
          nodeName = 'HITL_Middleware_Escalation';
          botResponse = '⚠️ HIGH-SEVERITY TRANSACTION DETECTED. LangGraph state checkpoint paused. Diverting to Human Supervisor desk via secure middleware. Zero data leaks permitted.';
          playChime();
          showSakugaToast('HITL ESCALATION ARMED!');
          recordAchievementEvent('HITL_ESCALATED');
        } else {
          nodeName = 'AutonomousRefundPolicyNode';
          botResponse = '🤖 HITL guardrails bypassed (Sandbox Mode): Auto-evaluated refund eligibility against SQL policy rules without human pause.';
        }
      } else if (lower.includes('order') || lower.includes('ord-') || lower.includes('status')) {
        nodeName = 'SQLQueryCheckpointerNode';
        botResponse = '📦 Order #ORD-9821 status: In Transit with FedEx Hub. Estimated delivery: Tomorrow 14:00. Automated Gmail notification transmitted via API.';
      } else if (lower.includes('headphone') || lower.includes('product') || lower.includes('recommend')) {
        nodeName = 'ChromaDBVectorRAGNode';
        botResponse = '🎧 ChromaDB semantic vector search matched 3 top items: Sony WH-1000XM5 (98% cosine similarity), Bose QC45 (94%), and Anker Q30 (91%).';
      } else {
        nodeName = 'LangChainDialogueNode';
        botResponse = `Received instruction "${queryText}". Multi-turn LangGraph state serialized in SQLite graph checkpoint.`;
      }

      setMessages((prev) => [...prev, { sender: 'bot', text: botResponse, node: nodeName }]);
      setIsProcessing(false);
      playPop();
    }, 550);
  };

  const handleSend = (val) => {
    const textToSend = (typeof val === 'string' ? val : inputVal).trim();
    if (!textToSend) return;
    simulateQuery(textToSend);
    setInputVal('');
    sendBtnRef.current?.done?.(1.2);
  };

  return (
    <div>
      {/* LangGraph Node Status Bar */}
      <div
        style={{
          background: 'rgba(5, 12, 34, 0.95)',
          padding: '0.6rem 1rem',
          border: '2px solid var(--p3-border)',
          marginBottom: '1rem',
          display: 'flex',
          flexWrap: 'wrap',
          gap: '0.85rem',
          fontSize: '0.82rem',
          fontFamily: 'var(--font-p3-mono)',
          alignItems: 'center',
          justifyContent: 'space-between',
          transform: 'skewX(-4deg)',
        }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.9rem', alignItems: 'center', transform: 'skewX(4deg)' }}>
          <span style={{ color: 'var(--p3-cyan)', fontWeight: 700 }}>
            ⚡ STATE: ACTIVE
          </span>
          <span style={{ color: '#38BDF8' }}>
            CHECKPOINT: SQLite
          </span>
          <span style={{ color: hitlArmed ? 'var(--p3-crimson)' : '#94A3B8', fontWeight: 700 }}>
            HITL: {hitlArmed ? 'ARMED' : 'BYPASSED'}
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', transform: 'skewX(4deg)' }}>
          <span style={{ fontSize: '0.74rem', color: '#94A3B8' }}>HITL GUARD</span>
          <SakugaToggle
            checked={hitlArmed}
            label="HITL Guard"
            onChange={(next) => {
              playPop();
              setHitlArmed(next);
              recordAchievementEvent('HITL_TOGGLED');
              showSakugaToast(next ? 'HITL GUARD ARMED' : 'HITL GUARD BYPASSED');
            }}
          />
        </div>
      </div>

      {/* Chat Messages Log */}
      <div
        style={{
          height: '220px',
          overflowY: 'auto',
          background: '#040716',
          border: '2px solid var(--p3-border)',
          padding: '0.9rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.75rem',
          marginBottom: '1rem',
        }}
      >
        {messages.map((m, idx) => (
          <div
            key={idx}
            style={{
              alignSelf: m.sender === 'user' ? 'flex-end' : 'flex-start',
              maxWidth: '88%',
              background: m.sender === 'user' ? 'var(--p3-cyan)' : 'var(--p3-bg-surface)',
              color: m.sender === 'user' ? '#000000' : 'var(--p3-ice)',
              padding: '0.6rem 0.9rem',
              border: m.sender === 'user' ? '2px solid #000' : '1.5px solid var(--p3-border)',
              boxShadow: '3px 3px 0 #000',
              fontSize: '0.9rem',
            }}
          >
            {m.node && (
              <div style={{ fontSize: '0.7rem', opacity: 0.8, marginBottom: '0.2rem', fontFamily: 'var(--font-p3-mono)', fontWeight: 700 }}>
                [NODE: {m.node}]
              </div>
            )}
            <div>{m.text}</div>
          </div>
        ))}
        {isProcessing && (
          <div style={{ fontSize: '0.85rem', color: 'var(--p3-cyan)', fontStyle: 'italic', fontFamily: 'var(--font-p3-mono)' }}>
            LangGraph state machine processing transitions...
          </div>
        )}
      </div>

      {/* Preset Test Prompts */}
      <div style={{ marginBottom: '1rem' }}>
        <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--p3-cyan)', marginBottom: '0.45rem', fontFamily: 'var(--font-p3-mono)' }}>
          TRANSMIT TEST COMMANDS:
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
          {[
            'Where is order #ORD-9821?',
            'Request $250 refund (Trigger HITL)',
            'Recommend noise canceling headphones',
          ].map((promptText) => (
            <button
              key={promptText}
              onClick={() => simulateQuery(promptText)}
              className="p3-tag"
              style={{
                cursor: 'pointer',
                background: 'var(--p3-bg-surface)',
                color: '#FFF',
                border: '1.5px solid var(--p3-cyan)',
                minHeight: '36px',
              }}
            >
              <span>&gt; {promptText}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Sakuga Dust Input Box */}
      <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center', flexWrap: 'wrap' }}>
        <div style={{ flex: '1 1 220px', minWidth: 0 }}>
          <SakugaInput
            value={inputVal}
            onChange={setInputVal}
            onEnter={handleSend}
            label="LangGraph support query"
            placeholder="Transmit support query to LangGraph..."
          />
        </div>
        <SakugaButton ref={sendBtnRef} size="sm" onClick={() => handleSend()} ariaLabel="Send message">
          <Send size={16} />
          <span>SEND</span>
        </SakugaButton>
      </div>
    </div>
  );
}

// -------------------------------------------------------------
// 2. TELECOM NETWORK INTELLIGENCE SIMULATOR
// -------------------------------------------------------------
function TelecomSimulator() {
  const [towers] = useState([
    { id: 'ALPHA-01', region: 'Hyderabad North Sector', latency: '18ms', packetLoss: '0.02%', temp: '42°C', failureProb: 12 },
    { id: 'BETA-02', region: 'Secunderabad Core Hub', latency: '54ms', packetLoss: '1.4%', temp: '55°C', failureProb: 62 },
    { id: 'GAMMA-03', region: 'Cyberabad Zone 4', latency: '142ms', packetLoss: '4.8%', temp: '68°C', failureProb: 92 },
    { id: 'DELTA-04', region: 'Gachibowli Ring Cluster', latency: '21ms', packetLoss: '0.01%', temp: '39°C', failureProb: 8 },
  ]);
  const [riskThreshold, setRiskThreshold] = useState(70);
  const [schemaValidation, setSchemaValidation] = useState(true);
  const [autoDivert, setAutoDivert] = useState(true);
  const [pipelineProgress, setPipelineProgress] = useState(0);
  const [predictionRun, setPredictionRun] = useState(false);
  const [loading, setLoading] = useState(false);
  const rfBtnRef = useRef(null);
  const progressTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (progressTimerRef.current) clearInterval(progressTimerRef.current);
    };
  }, []);

  const runRandomForestModel = () => {
    playBoop();
    setLoading(true);
    setPredictionRun(false);
    setPipelineProgress(0.08);

    let step = 0.08;
    if (progressTimerRef.current) clearInterval(progressTimerRef.current);
    progressTimerRef.current = setInterval(() => {
      step = Math.min(1, step + 0.23);
      setPipelineProgress(step);
      if (step >= 1) {
        clearInterval(progressTimerRef.current);
        progressTimerRef.current = null;
        setPredictionRun(true);
        setLoading(false);
        playChime();
        rfBtnRef.current?.done?.(1.8);
        showSakugaToast('RF ANALYSIS COMPLETE!');
        recordAchievementEvent('GRANT_XP', 150);
        if (riskThreshold >= 95 && schemaValidation && autoDivert) {
          recordAchievementEvent('TELECOM_MASTERED');
        }
      }
    }, 190);
  };

  const flaggedTowers = towers.filter((t) => t.failureProb >= riskThreshold);

  const telemetrySeries = [
    { time: 'T-25m', value: Math.max(12, Math.round(riskThreshold * 0.42)) },
    { time: 'T-20m', value: Math.max(18, Math.round(riskThreshold * 0.58)) },
    { time: 'T-15m', value: 48 },
    { time: 'T-10m', value: 62 },
    { time: 'T-05m', value: flaggedTowers.length ? 92 : 54 },
    { time: 'LIVE', value: predictionRun ? (autoDivert ? 24 : 88) : 74 },
  ];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.8rem' }}>
        <div>
          <span style={{ fontWeight: 800, fontSize: '1.2rem', fontFamily: 'var(--font-p3-display)', color: 'var(--p3-white)' }}>
            SECTOR 01 TELEMETRY // PYSPARK STREAM
          </span>
          <p style={{ fontSize: '0.82rem', color: '#94A3B8', fontFamily: 'var(--font-p3-mono)' }}>
            Airflow DAG Orchestration · 99.9% Reliability
          </p>
        </div>
        <SakugaButton
          ref={rfBtnRef}
          onClick={runRandomForestModel}
          disabled={loading}
          size="sm"
        >
          {loading ? <RefreshCw size={14} className="spin" /> : <Play size={14} />}
          <span>{loading ? 'ANALYZING...' : 'RUN RF CLASSIFIER'}</span>
        </SakugaButton>
      </div>

      {/* Sakuga Storm-Cloud ML Pipeline Progress */}
      {(loading || predictionRun) && (
        <div
          style={{
            background: 'rgba(5, 12, 34, 0.85)',
            border: '1.5px solid var(--p3-cyan)',
            padding: '0.6rem 1rem 0.9rem',
            marginBottom: '1rem',
            overflow: 'visible',
          }}
        >
          <div style={{ fontSize: '0.76rem', fontFamily: 'var(--font-p3-mono)', color: 'var(--p3-cyan)', fontWeight: 700 }}>
            PYSPARK + RANDOM FOREST INFERENCE STREAM
          </div>
          <SakugaProgress
            value={pipelineProgress}
            label="PySpark RF Inference"
            doneLabel="90.4% READY ✓"
          />
        </div>
      )}

      {/* Risk Sensitivity Threshold Slider & Safeguard Checkboxes */}
      <div
        style={{
          background: 'rgba(5, 12, 34, 0.85)',
          border: '1.5px solid var(--p3-border)',
          padding: '0.85rem 1rem 1rem',
          marginBottom: '1rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.85rem',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--p3-cyan)', fontFamily: 'var(--font-p3-mono)' }}>
              ANOMALY RISK THRESHOLD // {flaggedTowers.length} NODE{flaggedTowers.length === 1 ? '' : 'S'} FLAGGED
            </div>
            <div style={{ fontSize: '0.74rem', color: '#94A3B8', fontFamily: 'var(--font-p3-mono)' }}>
              Drag slider to calibrate Random Forest alert sensitivity
            </div>
          </div>
          <div style={{ minWidth: '210px', flex: '0 1 240px' }}>
            <SakugaSlider
              label="Anomaly Risk Threshold"
              min={50}
              max={95}
              step={5}
              unit="%"
              value={riskThreshold}
              onInput={(v) => setRiskThreshold(v)}
              onChange={(v) => showSakugaToast(`RISK THRESHOLD: ${v}%`)}
            />
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.8rem 1.5rem', borderTop: '1px solid rgba(27, 43, 92, 0.7)', paddingTop: '0.65rem' }}>
          <SakugaCheckbox
            checked={schemaValidation}
            onChange={(val) => {
              playPop();
              setSchemaValidation(val);
              showSakugaToast(val ? 'SCHEMA CHECK: ON' : 'SCHEMA CHECK: OFF');
            }}
          >
            Airflow Schema Validation
          </SakugaCheckbox>
          <SakugaCheckbox
            checked={autoDivert}
            onChange={(val) => {
              playPop();
              setAutoDivert(val);
              showSakugaToast(val ? 'AUTO-DIVERT: ARMED' : 'AUTO-DIVERT: MANUAL');
            }}
          >
            Auto-Divert At-Risk Traffic
          </SakugaCheckbox>
        </div>
      </div>

      {/* 21st.dev HUD Area Chart: Live PySpark Packet Anomaly Stream */}
      <div style={{ marginBottom: '1rem', border: '1px solid var(--p3-border)', padding: '0.55rem', background: 'rgba(4, 9, 26, 0.7)' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.45rem', gap: '0.5rem' }}>
          <span style={{ fontFamily: 'var(--font-p3-mono)', fontSize: '0.72rem', color: 'var(--p3-cyan)', fontWeight: 700 }}>
            21ST HUD STREAM // ANOMALY RISK WAVEFORM
          </span>
          {loading && (
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontFamily: 'var(--font-p3-mono)', fontSize: '0.7rem', color: 'var(--p3-gold)' }}>
              <TargetingUI style={{ width: '24px', height: '24px' }} pathColor="#FFE600" outerRingColor="rgba(255, 230, 0, 0.55)" />
              LOCKING TARGETS...
            </span>
          )}
        </div>
        <HudAreaChart
          data={telemetrySeries}
          showYAxis={true}
          gradientColor={flaggedTowers.length > 0 && !autoDivert ? '#FF1E44' : '#00D2FF'}
          borderColor={flaggedTowers.length > 0 && !autoDivert ? '#FF1E44' : '#00D2FF'}
          dotColor="#00D2FF"
          unit="% RISK"
          title="PYSPARK TELEMETRY"
          height={155}
        />
      </div>

      {/* Tower Grid */}
      <div className="p3-grid-towers" style={{ marginBottom: '1rem' }}>
        {towers.map((t) => {
          const isAtRisk = t.failureProb >= riskThreshold;
          const statusLabel = isAtRisk ? 'CRITICAL RISK' : 'STABLE';
          return (
            <div
              key={t.id}
              className="p3-card"
              style={{
                padding: '0.9rem',
                border: isAtRisk ? '2px solid var(--p3-crimson)' : '2px solid var(--p3-border)',
                background: isAtRisk ? 'rgba(255, 30, 68, 0.1)' : 'var(--p3-bg-surface)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.3rem', gap: '0.4rem', flexWrap: 'wrap' }}>
                <span style={{ fontWeight: 800, fontFamily: 'var(--font-p3-mono)', fontSize: '0.95rem' }}>{t.id}</span>
                <span
                  style={{
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    color: isAtRisk ? '#FFF' : 'var(--p3-cyan)',
                    background: isAtRisk ? 'var(--p3-crimson)' : 'rgba(0, 210, 255, 0.15)',
                    padding: '0.15rem 0.5rem',
                    fontFamily: 'var(--font-p3-mono)',
                  }}
                >
                  {statusLabel} ({t.failureProb}%)
                </span>
              </div>
              <div style={{ fontSize: '0.78rem', color: '#94A3B8', marginBottom: '0.5rem' }}>{t.region}</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.3rem', fontSize: '0.8rem', fontFamily: 'var(--font-p3-mono)' }}>
                <div>PING: <strong>{t.latency}</strong></div>
                <div>LOSS: <strong>{t.packetLoss}</strong></div>
                <div>TEMP: <strong>{t.temp}</strong></div>
                <div>RISK: <strong style={{ color: isAtRisk ? 'var(--p3-crimson)' : 'var(--p3-cyan)' }}>{t.failureProb}%</strong></div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Random Forest Output */}
      {predictionRun && (
        <div
          style={{
            background: 'rgba(0, 210, 255, 0.08)',
            border: '2px solid var(--p3-cyan)',
            padding: '1rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--p3-cyan)', fontWeight: 800, fontSize: '1.1rem', fontFamily: 'var(--font-p3-display)', marginBottom: '0.4rem' }}>
            <Activity size={18} />
            <span>RANDOM FOREST CLASSIFICATION (90.4% CONFIDENCE)</span>
          </div>
          <p style={{ fontSize: '0.92rem', color: '#FFF', marginBottom: '0.5rem' }}>
            🚩 <strong>{flaggedTowers.length > 0 ? flaggedTowers.map((t) => `${t.id} (${t.failureProb}%)`).join(', ') : 'No nodes'}</strong> exceeded {riskThreshold}% failure threshold within 48 hours.
          </p>
          <div style={{ fontSize: '0.82rem', color: '#CBD5E1', background: '#020617', padding: '0.6rem 0.8rem', border: '1px solid var(--p3-border)', fontFamily: 'var(--font-p3-mono)' }}>
            ⚡ <strong>Airflow Action ({schemaValidation ? 'Schema Verified' : 'Unchecked'}):</strong>{' '}
            {autoDivert
              ? 'Diverted packet flow to healthy sectors. Network downtime reduced by 20%.'
              : 'Alert logged only — manual reroute awaiting operator confirmation.'}
          </div>
        </div>
      )}
    </div>
  );
}

// -------------------------------------------------------------
// 3. SENTIMENT NLP ANALYSIS SIMULATOR
// -------------------------------------------------------------
function SentimentSimulator() {
  const [text, setText] = useState('Automated telecom AI solved my outage in 30 seconds, phenomenal work!');
  const [customReview, setCustomReview] = useState('');
  const [result, setResult] = useState({
    sentiment: 'VERY POSITIVE',
    confidence: '96.2%',
    emoji: '🤩',
    entities: ['telecom AI', '30 seconds', 'phenomenal work'],
    color: 'var(--p3-cyan)',
  });

  const analyze = (sampleText, isCustom = false) => {
    if (!sampleText.trim()) return;
    playBoop();
    setText(sampleText);

    const lower = sampleText.toLowerCase();
    let sentiment = 'NEUTRAL RESONANCE';
    let confidence = '78.2%';
    let emoji = '😐';
    let color = '#38BDF8';
    let entities = sampleText
      .split(/\s+/)
      .filter((w) => w.length > 4)
      .slice(0, 3)
      .map((w) => w.replace(/[^a-z0-9-]/gi, ''));

    if (!entities.length) entities = ['customer transmission'];

    if (
      lower.includes('phenomenal') ||
      lower.includes('great') ||
      lower.includes('30 seconds') ||
      lower.includes('brilliant') ||
      lower.includes('love') ||
      lower.includes('fast') ||
      lower.includes('awesome')
    ) {
      sentiment = 'HIGH POSITIVE RESONANCE';
      confidence = '96.4%';
      emoji = '🤩';
      color = 'var(--p3-cyan)';
    } else if (
      lower.includes('dropped') ||
      lower.includes('unacceptable') ||
      lower.includes('frustrat') ||
      lower.includes('terrible') ||
      lower.includes('slow') ||
      lower.includes('bad') ||
      lower.includes('broken')
    ) {
      sentiment = 'CRITICAL NEGATIVE // SEV-1';
      confidence = '94.1%';
      emoji = '😡';
      color = 'var(--p3-crimson)';
    }

    setResult({ sentiment, confidence, emoji, color, entities });
    playPop();
    showSakugaToast(`NLP: ${sentiment.split(' ')[0]} [${confidence}]`);
    if (isCustom && sampleText.trim().length >= 20) {
      recordAchievementEvent('SENTIMENT_CUSTOM');
      recordAchievementEvent('GRANT_XP', 100);
    }
  };

  return (
    <div>
      <div style={{ marginBottom: '1rem' }}>
        <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--p3-cyan)', marginBottom: '0.4rem', fontFamily: 'var(--font-p3-mono)' }}>
          SELECT REVIEWS (VOICE CALL & TEXT CORPUS):
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
          {[
            'Automated telecom AI solved my outage in 30 seconds, phenomenal work!',
            'Waited 45 minutes on hold and call dropped. Completely unacceptable.',
            'The service is functional, but the mobile dashboard takes time to update.',
          ].map((sample) => (
            <button
              key={sample}
              onClick={() => analyze(sample)}
              style={{
                textAlign: 'left',
                padding: '0.6rem 0.8rem',
                minHeight: '44px',
                border: '1.5px solid var(--p3-border)',
                background: text === sample ? 'rgba(0, 210, 255, 0.15)' : 'var(--p3-bg-surface)',
                color: '#FFF',
                fontSize: '0.85rem',
                cursor: 'pointer',
                fontFamily: 'var(--font-p3-tech)',
              }}
            >
              &gt; &ldquo;{sample}&rdquo;
            </button>
          ))}
        </div>
      </div>

      {/* Custom Review Sakuga Input */}
      <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center', flexWrap: 'wrap', marginBottom: '1rem' }}>
        <div style={{ flex: '1 1 220px', minWidth: 0 }}>
          <SakugaInput
            value={customReview}
            onChange={setCustomReview}
            onEnter={(val) => {
              analyze(val, true);
              setCustomReview('');
            }}
            label="Analyze custom review"
            placeholder="Type any 20+ char review to classify sentiment..."
          />
        </div>
        <SakugaButton
          size="sm"
          showDoneOnClick
          onClick={() => {
            analyze(customReview, true);
            setCustomReview('');
          }}
        >
          <span>ANALYZE</span>
        </SakugaButton>
      </div>

      {/* Analysis Result Card */}
      <div
        style={{
          padding: '1.1rem',
          background: '#040717',
          border: `2px solid ${result.color}`,
          boxShadow: `4px 4px 0 #000, 0 0 20px ${result.color}`,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.8rem', gap: '0.6rem' }}>
          <div>
            <div style={{ fontWeight: 800, fontSize: '1.35rem', fontFamily: 'var(--font-p3-display)', color: result.color }}>
              {result.sentiment} [{result.confidence}]
            </div>
            <div style={{ color: '#94A3B8', fontSize: '0.82rem', fontFamily: 'var(--font-p3-mono)' }}>
              TensorFlow + SpaCy NLP Baseline: 89% Target Exceeded
            </div>
          </div>
          <span style={{ fontSize: '2.2rem', flexShrink: 0 }}>{result.emoji}</span>
        </div>

        <div style={{ fontSize: '0.82rem', color: '#94A3B8', fontFamily: 'var(--font-p3-mono)' }}>
          <strong style={{ color: '#FFF' }}>EXTRACTED PSYCHE ENTITIES:</strong>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: '0.35rem' }}>
            {result.entities.map((ent) => (
              <span key={ent} className="p3-tag" style={{ fontSize: '0.78rem' }}>
                <span>🏷️ {ent}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
