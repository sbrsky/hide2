import { useState, useEffect, useRef } from 'react';
import { motion, useInView, useAnimation, AnimatePresence } from 'framer-motion';
import {
  FileText, Cpu, Bot, ShieldCheck, Rocket, Wrench, Store,
  BookOpen, Users, Sparkles, Settings, ChevronDown, ChevronUp,
  TrendingUp, Clock, Star, Zap, Globe, ArrowRight, CheckCircle2,
  Circle, AlertCircle, X, DollarSign
} from 'lucide-react';
import './RoadmapPage.css';

/* ─────────────────────────────────────────────
   TIMING DATA — displayed on the vertical rail
───────────────────────────────────────────── */
const TIMING = [
  {
    label: '2 weeks',
    sublabel: 'to completion',
    note: '30% cost left',
    noteIcon: DollarSign,
    accent: '#c5a365',
    active: true,
  },
  {
    label: '3–5 months',
    sublabel: 'development',
    note: 'AI-driven',
    noteIcon: Cpu,
    accent: '#6366f1',
    active: false,
  },
  {
    label: '~1 month',
    sublabel: '+ safety buffer',
    note: 'LIAA compliance',
    noteIcon: ShieldCheck,
    accent: '#10b981',
    active: false,
  },
  {
    label: '3 months',
    sublabel: 'warranty',
    note: '+ ongoing',
    noteIcon: Star,
    accent: '#f59e0b',
    active: false,
  },
  {
    label: 'TBD',
    sublabel: 'post-launch',
    note: 'pivot ready',
    noteIcon: Rocket,
    accent: '#ec4899',
    active: false,
  },
];

/* ─────────────────────────────────────────────
   DATA
───────────────────────────────────────────── */
const OVERALL_PROGRESS = 22;

const PHASES = [
  {
    id: 1,
    label: 'Phase 1',
    title: 'Product Owner & PRD',
    subtitle: 'Discovery → Strategy → Architecture',
    icon: FileText,
    color: '#c5a365',
    glow: 'rgba(197,163,101,0.35)',
    status: 'in-progress',
    progress: 70,
    duration: '~4 weeks',
    team: 'Product Owner · Stakeholders',
    badge: null,
    epics: [
      { name: 'Market Research & Competitive Analysis', done: true },
      { name: 'User Personas & Journey Maps', done: true },
      { name: 'Core PRD v1.0 — Feature Catalogue', done: true },
      { name: 'Information Architecture', done: true },
      { name: 'Tech Stack Decision & Cost Model', done: false },
      { name: 'Approval & Sign-off', done: false },
    ],
  },
  {
    id: 2,
    label: 'Phase 2',
    title: 'AI-Driven Development',
    subtitle: 'The Core Engine — 6 Parallel Epics',
    icon: Cpu,
    color: '#6366f1',
    glow: 'rgba(99,102,241,0.35)',
    status: 'upcoming',
    progress: 0,
    duration: '3–5 months',
    team: 'CTO Oversight · AI-Agent Dev Team',
    badge: { label: 'AI-Agents', icon: Bot },
    epics: [
      { id: '2.1', name: 'Site + Shop v1', detail: 'API compatibility layer, headless CMS, booking engine v1', icon: Globe, done: false },
      { id: '2.2', name: 'Internal Booking System', detail: 'Legacy sync adapters, availability grid, reservation state machine', icon: BookOpen, done: false },
      { id: '2.3', name: 'Shop UI', detail: 'Product catalogue, cart, Stripe / PayMe integration', icon: Store, done: false },
      { id: '2.4', name: 'Resident Portal', detail: 'Onboarding flow, docs vault, service requests, chat', icon: Users, done: false },
      { id: '2.5', name: 'AI Features', detail: 'LIAA-ready smart assistant, predictive pricing, anomaly detection', icon: Sparkles, liaa: true, done: false },
      { id: '2.6', name: 'Admin System', detail: 'Role management, analytics dashboard, ops centre, marketing hub', icon: Settings, done: false },
    ],
  },
  {
    id: 3,
    label: 'Phase 3',
    title: 'Real-User Testing & LIAA',
    subtitle: 'QA → UAT → Regulatory Compliance',
    icon: ShieldCheck,
    color: '#10b981',
    glow: 'rgba(16,185,129,0.35)',
    status: 'upcoming',
    progress: 0,
    duration: '+1 month buffer',
    team: 'QA Engineers · Legal · LIAA Auditor',
    badge: { label: 'LIAA Compliant', icon: ShieldCheck },
    epics: [
      { name: 'Automated Regression Suite', done: false },
      { name: 'User Acceptance Testing (UAT)', done: false },
      { name: 'LIAA Data-Privacy Audit', done: false, liaa: true },
      { name: 'Performance & Load Testing', done: false },
      { name: 'Security Penetration Test', done: false },
      { name: 'Stakeholder Sign-off & Go-Live', done: false },
    ],
  },
  {
    id: 4,
    label: 'Phase 4',
    title: 'Post-Launch Support',
    subtitle: 'Warranty · Ongoing · Evolution',
    icon: Wrench,
    color: '#f59e0b',
    glow: 'rgba(245,158,11,0.35)',
    status: 'upcoming',
    progress: 0,
    duration: '3 mo warranty + ongoing',
    team: 'Support Team · AI-Agents for Support',
    badge: { label: 'AI Support', icon: Bot },
    epics: [
      { name: '3-Month Warranty', detail: 'Critical bug fixes, SLA 99.5 %', icon: Clock, done: false },
      { name: 'Post-Warranty Tier', detail: 'Retainer model, feature requests, dedicated on-call', icon: Star, done: false },
      { name: 'Product Evolution', detail: 'Quarterly sprints driven by data & user feedback', icon: TrendingUp, done: false },
    ],
  },
  {
    id: 5,
    label: 'Phase 5',
    title: 'Future Vision',
    subtitle: 'Startup Pivot · Scale · New Verticals',
    icon: Rocket,
    color: '#ec4899',
    glow: 'rgba(236,72,153,0.5)',
    status: 'future',
    progress: 0,
    duration: 'Post-launch · TBD',
    team: 'Founding Team · Investors',
    badge: { label: 'Startup Pivot', icon: Zap },
    epics: [
      { name: 'Multi-Property SaaS Platform', done: false },
      { name: 'Marketplace for Co-living Providers', done: false },
      { name: 'AI Yield-Management Engine v2', done: false },
      { name: 'Mobile Native Apps (iOS & Android)', done: false },
      { name: 'Series A Fundraising Readiness', done: false },
    ],
  },
];

type EpicItem = {
  id?: string;
  name: string;
  detail?: string;
  icon?: React.ElementType;
  done: boolean;
  liaa?: boolean;
};

type Phase = {
  id: number;
  label: string;
  title: string;
  subtitle: string;
  icon: React.ElementType;
  color: string;
  glow: string;
  status: string;
  progress: number;
  duration: string;
  team: string;
  badge: { label: string; icon: React.ElementType } | null;
  epics: EpicItem[];
};

const statusConfig: Record<string, { label: string; color: string }> = {
  'in-progress': { label: 'In Progress', color: '#c5a365' },
  'upcoming':    { label: 'Upcoming',    color: '#6366f1' },
  'future':      { label: 'Future',      color: '#ec4899' },
  'done':        { label: 'Complete',    color: '#10b981' },
};

/* ─────────────────────────────────────────────
   NEURAL PARTICLE CANVAS
───────────────────────────────────────────── */
function NeuralParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let W = (canvas.width = canvas.offsetWidth);
    let H = (canvas.height = canvas.offsetHeight);
    type Dot = { x: number; y: number; vx: number; vy: number; r: number };
    const dots: Dot[] = Array.from({ length: 55 }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.28, vy: (Math.random() - 0.5) * 0.28,
      r: Math.random() * 1.4 + 0.4,
    }));
    let raf: number;
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      for (const d of dots) {
        d.x += d.vx; d.y += d.vy;
        if (d.x < 0 || d.x > W) d.vx *= -1;
        if (d.y < 0 || d.y > H) d.vy *= -1;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(99,102,241,0.45)';
        ctx.fill();
      }
      for (let i = 0; i < dots.length; i++) {
        for (let j = i + 1; j < dots.length; j++) {
          const dx = dots[i].x - dots[j].x;
          const dy = dots[i].y - dots[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 110) {
            ctx.beginPath();
            ctx.moveTo(dots[i].x, dots[i].y);
            ctx.lineTo(dots[j].x, dots[j].y);
            ctx.strokeStyle = `rgba(99,102,241,${0.12 * (1 - dist / 110)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
      raf = requestAnimationFrame(draw);
    };
    draw();
    const onResize = () => { W = canvas.width = canvas.offsetWidth; H = canvas.height = canvas.offsetHeight; };
    window.addEventListener('resize', onResize);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', onResize); };
  }, []);
  return <canvas ref={canvasRef} className="rm-particles" />;
}

/* ─────────────────────────────────────────────
   HERO PROGRESS
───────────────────────────────────────────── */
function HeroProgress() {
  const controls = useAnimation();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (inView) controls.start({ width: `${OVERALL_PROGRESS}%`, transition: { duration: 1.8, ease: 'easeOut' } });
  }, [inView, controls]);

  return (
    <motion.section ref={ref} className="rm-hero"
      initial={{ opacity: 0, y: -30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
      <div className="rm-hero-badge">
        <Sparkles size={14} />
        <span>Development Roadmap · HIDE Coliving CRM</span>
      </div>
      <h1 className="rm-hero-title">
        Building the Future of<br />
        <span className="rm-gradient-text">Coliving Management</span>
      </h1>
      <p className="rm-hero-sub">
        AI-first CRM platform — from PRD to post-launch evolution.<br />
        Developed with CTO oversight &amp; AI-Agent teams under LIAA compliance.
      </p>
      <div className="rm-overall-wrap">
        <div className="rm-overall-labels">
          <span>Overall Progress</span>
          <span className="rm-overall-pct">{OVERALL_PROGRESS}%</span>
        </div>
        <div className="rm-progress-track">
          <motion.div className="rm-progress-fill" style={{ width: 0 }} animate={controls} />
          <div className="rm-progress-glow" style={{ left: `${OVERALL_PROGRESS}%` }} />
        </div>
        <div className="rm-phase-dots">
          {PHASES.map(p => (
            <div key={p.id} className="rm-phase-dot-item" style={{ left: `${(p.id - 1) * 25}%` }}>
              <div className="rm-dot-pip" style={{ background: p.color, boxShadow: `0 0 8px ${p.glow}` }} />
              <span className="rm-dot-label">{p.label}</span>
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}

/* ─────────────────────────────────────────────
   ANIMATED VERTICAL RAIL
───────────────────────────────────────────── */

function RailOverlay() {
  return (
    <div className="rm-rail-overlay" aria-hidden="true">
      {/* Base line */}
      <div className="rm-rail-line-base" />

      {/* Active scanner beam — oscillates in Phase 1 zone */}
      <div className="rm-rail-scanner" />

      {/* Leading bright comet */}
      <div className="rm-rail-comet" />
    </div>
  );
}

/* ─────────────────────────────────────────────
   TIME CELL — left column per phase row
───────────────────────────────────────────── */
function TimeCell({ timing, phase, index }: {
  timing: typeof TIMING[0];
  phase: Phase;
  index: number;
}) {
  const NoteIcon = timing.noteIcon;
  const inViewRef = useRef(null);
  const inView = useInView(inViewRef, { once: true, margin: '-60px' });

  return (
    <motion.div
      ref={inViewRef}
      className="rm-time-cell"
      initial={{ opacity: 0, x: -20 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.12 + 0.2 }}
    >
      {/* Time labels (right-aligned text) */}
      <div className="rm-tc-text">
        <div className="rm-tc-dur" style={{ color: timing.accent }}>{timing.label}</div>
        <div className="rm-tc-sub">{timing.sublabel}</div>
        {timing.note && (
          <div className="rm-tc-note" style={{ color: timing.accent }}>
            <NoteIcon size={10} />
            {timing.note}
          </div>
        )}
      </div>

      {/* Node dot — sits on the rail line */}
      <div className="rm-tc-dot-area">
        {/* Ping rings for active phase */}
        {phase.status === 'in-progress' && (
          <>
            <div className="rm-tc-ring rm-tc-ring-1" style={{ borderColor: phase.color }} />
            <div className="rm-tc-ring rm-tc-ring-2" style={{ borderColor: phase.color }} />
          </>
        )}
        <div
          className="rm-tc-dot"
          style={{
            background: phase.color,
            boxShadow: `0 0 ${phase.status === 'in-progress' ? '14px 4px' : '6px 1px'} ${phase.glow}`,
          }}
        />
      </div>
    </motion.div>
  );
}

/* ─────────────────────────────────────────────
   PHASE CARD
───────────────────────────────────────────── */
function PhaseCard({ phase, index }: { phase: Phase; index: number }) {
  const [expanded, setExpanded] = useState(phase.status === 'in-progress');
  const CardIcon = phase.icon;
  const controls = useAnimation();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  useEffect(() => {
    if (inView) controls.start({ opacity: 1, x: 0, transition: { duration: 0.6, delay: index * 0.15 } });
  }, [inView, controls, index]);

  const isFuture = phase.status === 'future';
  const { label: statusLabel, color: statusColor } = statusConfig[phase.status];

  return (
    <motion.div
      ref={ref}
      className={`rm-card ${isFuture ? 'rm-card-future' : ''}`}
      style={{ '--phase-color': phase.color, '--phase-glow': phase.glow } as React.CSSProperties}
      initial={{ opacity: 0, x: 30 }}
      animate={controls}
      whileHover={{ scale: 1.012, boxShadow: `0 0 40px ${phase.glow}` }}
      transition={{ type: 'spring', stiffness: 200, damping: 22 }}>

      <div className="rm-card-accent" style={{ background: phase.color }} />

      <div className="rm-card-inner">
        <div className="rm-card-head" onClick={() => setExpanded(!expanded)}>
          <div className="rm-card-icon-wrap" style={{ background: `${phase.color}22`, border: `1px solid ${phase.color}44` }}>
            <CardIcon size={22} color={phase.color} />
          </div>
          <div className="rm-card-meta">
            <div className="rm-card-labels">
              <span className="rm-card-phase" style={{ color: phase.color }}>{phase.label}</span>
              <span className="rm-status-badge" style={{ background: `${statusColor}22`, color: statusColor, border: `1px solid ${statusColor}44` }}>
                {phase.status === 'in-progress' && <span className="rm-pulse" style={{ background: statusColor }} />}
                {statusLabel}
              </span>
              {phase.badge && (
                <span className="rm-ai-badge">
                  <phase.badge.icon size={11} />
                  {phase.badge.label}
                </span>
              )}
            </div>
            <h2 className="rm-card-title">{phase.title}</h2>
            <p className="rm-card-subtitle">{phase.subtitle}</p>
          </div>
          <button className="rm-expand-btn" aria-label={expanded ? 'Collapse' : 'Expand'}>
            {expanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
          </button>
        </div>

        <div className="rm-card-info-row">
          <span className="rm-info-chip"><Clock size={12} />{phase.duration}</span>
          <span className="rm-info-chip"><Users size={12} />{phase.team}</span>
        </div>

        {phase.progress > 0 && (
          <div className="rm-card-progress">
            <div className="rm-progress-track rm-card-track">
              <motion.div className="rm-progress-fill" style={{ background: phase.color }}
                initial={{ width: 0 }}
                animate={inView ? { width: `${phase.progress}%` } : { width: 0 }}
                transition={{ duration: 1.4, ease: 'easeOut', delay: index * 0.15 + 0.3 }} />
            </div>
            <span className="rm-progress-label" style={{ color: phase.color }}>{phase.progress}%</span>
          </div>
        )}

        <AnimatePresence>
          {expanded && (
            <motion.div className="rm-epics"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.4, ease: 'easeInOut' }}>
              <div className="rm-epics-inner">
                {phase.epics.map((epic, i) => {
                  const EpicIcon = epic.icon || (epic.done ? CheckCircle2 : Circle);
                  return (
                    <motion.div key={i} className="rm-epic-item"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}>
                      <div className="rm-epic-icon-wrap" style={{ color: epic.done ? '#10b981' : phase.color }}>
                        {epic.done ? <CheckCircle2 size={15} /> : <EpicIcon size={15} />}
                      </div>
                      <div className="rm-epic-content">
                        <div className="rm-epic-name-row">
                          {epic.id && <span className="rm-epic-id" style={{ color: phase.color }}>{epic.id}</span>}
                          <span className="rm-epic-name">{epic.name}</span>
                          {epic.liaa && (
                            <span className="rm-liaa-badge">
                              <ShieldCheck size={10} />
                              LIAA
                            </span>
                          )}
                        </div>
                        {epic.detail && <p className="rm-epic-detail">{epic.detail}</p>}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

/* ─────────────────────────────────────────────
   CONNECTOR between rows
───────────────────────────────────────────── */
function PhaseConnector({ color, active }: { color: string; active: boolean }) {
  return (
    <div className="rm-connector">
      <div className="rm-connector-line" />
      {active && <div className="rm-connector-glow" style={{ background: `linear-gradient(to bottom, ${color}, transparent)` }} />}
      <div className="rm-connector-arrow">
        <ArrowRight size={12} color="#6366f1" />
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   MAIN PAGE
───────────────────────────────────────────── */
export default function RoadmapPage() {
  const [showClose, setShowClose] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setShowClose(true), 300);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="rm-root">
      <NeuralParticles />
      <div className="rm-blob rm-blob-1" />
      <div className="rm-blob rm-blob-2" />
      <div className="rm-blob rm-blob-3" />

      {/* Top bar */}
      <div className="rm-topbar">
        <div className="rm-topbar-logo">
          <svg width="22" height="22" fill="#c5a365" viewBox="0 0 48 48">
            <path d="M39.556 34.145V13.855c0 1.854-2.68 3.49-6.763 4.464C30.291 18.916 27.263 19.266 24 19.266s-6.292-.35-8.793-.947c-4.084-.975-6.763-2.61-6.763-4.464v20.29c0 1.853 2.679 3.489 6.763 4.464C17.7 39.207 20.737 39.556 24 39.556s6.291-.35 8.793-.947c4.084-.975 6.763-2.611 6.763-4.464z"/>
          </svg>
          <span>HIDE · Coliving CRM</span>
        </div>
        {showClose && (
          <motion.button className="rm-close-btn" onClick={() => window.history.back()}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <X size={16} />
            <span>Close</span>
          </motion.button>
        )}
      </div>

      <div className="rm-scroll-container">
        <HeroProgress />

        {/* Legend */}
        <motion.div className="rm-legend"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
          {Object.entries(statusConfig).map(([key, val]) => (
            <div key={key} className="rm-legend-item">
              {key === 'in-progress' ? <AlertCircle size={13} color={val.color} />
                : key === 'done' ? <CheckCircle2 size={13} color={val.color} />
                : <Circle size={13} color={val.color} />}
              <span style={{ color: val.color }}>{val.label}</span>
            </div>
          ))}
        </motion.div>

        {/* ── Main Timeline Layout ───────────────── */}
        <div className="rm-tl-layout">

          {/* Animated Rail Overlay — spans full height */}
          <RailOverlay />

          {/* Phase rows */}
          {PHASES.map((phase, i) => (
            <div key={phase.id} className="rm-tl-row">
              {/* Left: time cell */}
              <TimeCell timing={TIMING[i]} phase={phase} index={i} />

              {/* Right: card + connector */}
              <div className="rm-tl-card-col">
                <PhaseCard phase={phase} index={i} />
                {i < PHASES.length - 1 && (
                  <PhaseConnector color={phase.color} active={phase.status === 'in-progress'} />
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Footer note */}
        <motion.div className="rm-footer-note"
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
          <ShieldCheck size={14} color="#10b981" />
          <span>All AI features adhere to LIAA data-privacy regulations. CTO oversight at every gate.</span>
        </motion.div>
      </div>
    </div>
  );
}
