'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState, useRef } from 'react';
import { ArrowRight, Play, TrendingUp, Clock, Zap, CheckCircle2 } from 'lucide-react';

const LiquidEther = dynamic(() => import('../backgrounds/LiquidEther'), {
  ssr: false,
  loading: () => null,
});

// Animated counter hook
function useCounter(target: number, duration: number = 1800, start: boolean = false) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, start]);
  return value;
}

// Activity feed items
const activityItems = [
  { icon: CheckCircle2, color: '#5227FF', label: 'Invoice #4821 processed automatically', time: '2s ago' },
  { icon: Zap,          color: '#00D4FF', label: 'Lead synced to Salesforce CRM',         time: '8s ago' },
  { icon: CheckCircle2, color: '#FF9FFC', label: 'Approval workflow triggered for HR',     time: '15s ago' },
  { icon: Zap,          color: '#B19EEF', label: 'Report generated & emailed to team',    time: '28s ago' },
];

// SVG chart path (pre-computed points for a smooth upward trending line)
const chartPoints = [
  [0, 72], [12, 65], [24, 68], [36, 55], [48, 58],
  [60, 45], [72, 48], [84, 38], [96, 42], [108, 30],
  [120, 33], [132, 22], [144, 25], [156, 15], [168, 10],
  [180, 14], [192, 6],
];
const lineD = chartPoints.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p[0]} ${p[1]}`).join(' ');
const areaD = `${lineD} L 192 80 L 0 80 Z`;

function DashboardCard({ animate }: { animate: boolean }) {
  const tasks    = useCounter(1247, 1600, animate);
  const timeSaved = useCounter(43, 1400, animate);
  const errors   = useCounter(12, 1200, animate);
  const uptime   = useCounter(99, 1000, animate);

  return (
    <div className="relative w-full max-w-lg">
      {/* Glow */}
      <div className="absolute -inset-4 bg-zertain-primary/20 blur-3xl rounded-full pointer-events-none" />

      {/* Main card */}
      <div className="relative glass-effect rounded-3xl border border-white/10 backdrop-blur-xl shadow-2xl overflow-hidden">

        {/* Card top bar */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
          <div className="flex items-center gap-2">
            <div className="flex gap-1.5">
              <span className="w-3 h-3 rounded-full bg-red-400/70" />
              <span className="w-3 h-3 rounded-full bg-yellow-400/70" />
              <span className="w-3 h-3 rounded-full bg-green-400/70" />
            </div>
            <span className="text-white/40 text-xs font-mono ml-2">zertain · dashboard</span>
          </div>
          <span className="flex items-center gap-1.5 text-xs text-emerald-400 font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Live
          </span>
        </div>

        <div className="p-5 space-y-4">

          {/* Metric tiles row */}
          <div className="grid grid-cols-4 gap-3">
            {[
              { label: 'Tasks Today',  value: tasks,     suffix: '',  color: '#5227FF', icon: Zap },
              { label: 'Hours Saved',  value: timeSaved, suffix: 'h', color: '#00D4FF', icon: Clock },
              { label: 'Errors Caught', value: errors,   suffix: '',  color: '#FF9FFC', icon: CheckCircle2 },
              { label: 'Uptime',       value: uptime,    suffix: '%', color: '#B19EEF', icon: TrendingUp },
            ].map((m, i) => (
              <div
                key={i}
                className="rounded-xl p-3 flex flex-col gap-1"
                style={{ background: `${m.color}18`, border: `1px solid ${m.color}30` }}
              >
                <m.icon className="w-3.5 h-3.5 mb-0.5" style={{ color: m.color }} />
                <span className="text-white font-bold text-base leading-none font-display">
                  {m.value.toLocaleString()}{m.suffix}
                </span>
                <span className="text-white/40 text-[9px] leading-tight">{m.label}</span>
              </div>
            ))}
          </div>

          {/* Chart area */}
          <div className="rounded-2xl p-4" style={{ background: 'rgba(82,39,255,0.08)', border: '1px solid rgba(82,39,255,0.2)' }}>
            <div className="flex items-center justify-between mb-3">
              <span className="text-white/60 text-xs font-medium">Automation efficiency</span>
              <span className="text-emerald-400 text-xs font-semibold flex items-center gap-1">
                <TrendingUp className="w-3 h-3" />
                +60% this month
              </span>
            </div>
            <svg viewBox="0 0 192 80" className="w-full h-16" preserveAspectRatio="none">
              <defs>
                <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#5227FF" stopOpacity="0.5" />
                  <stop offset="100%" stopColor="#5227FF" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#5227FF" />
                  <stop offset="50%" stopColor="#00D4FF" />
                  <stop offset="100%" stopColor="#FF9FFC" />
                </linearGradient>
                {/* Draw-on animation */}
                <clipPath id="chartClip">
                  <rect x="0" y="0" width="192" height="80">
                    {animate && (
                      <animate attributeName="width" from="0" to="192" dur="1.8s" fill="freeze" />
                    )}
                  </rect>
                </clipPath>
              </defs>
              {/* Area fill */}
              <path d={areaD} fill="url(#chartGrad)" clipPath="url(#chartClip)" />
              {/* Line */}
              <path d={lineD} fill="none" stroke="url(#lineGrad)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" clipPath="url(#chartClip)" />
              {/* End dot */}
              <circle cx="192" cy="6" r="3" fill="#FF9FFC">
                <animate attributeName="opacity" values="1;0.3;1" dur="1.5s" repeatCount="indefinite" />
              </circle>
            </svg>
          </div>

          {/* Live activity feed */}
          <div className="space-y-2">
            <span className="text-white/40 text-[10px] uppercase tracking-widest font-medium">Live activity</span>
            {activityItems.map((item, i) => (
              <div
                key={i}
                className="flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors"
                style={{ background: 'rgba(255,255,255,0.04)', animationDelay: `${i * 0.1}s` }}
              >
                <item.icon className="w-3.5 h-3.5 flex-shrink-0" style={{ color: item.color }} />
                <span className="text-white/70 text-xs flex-1 leading-tight">{item.label}</span>
                <span className="text-white/30 text-[10px] flex-shrink-0 font-mono">{item.time}</span>
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
}

export default function HeroSection() {
  const [animate, setAnimate] = useState(false);
  const rightRef = useRef<HTMLDivElement>(null);

  // Trigger counters + chart when card enters viewport
  useEffect(() => {
    const el = rightRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setAnimate(true); observer.disconnect(); } },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-b from-zertain-darkBg via-zertain-dark to-zertain-dark">
      {/* Static gradient bg */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_30%_40%,#5227FF33,transparent),radial-gradient(ellipse_60%_50%_at_80%_20%,#00D4FF22,transparent),radial-gradient(ellipse_60%_50%_at_20%_80%,#FF9FFC22,transparent)]" />

      {/* WebGL background */}
      <div className="absolute inset-0 opacity-40">
        <LiquidEther
          colors={['#5227FF', '#00D4FF', '#FF9FFC']}
          mouseForce={19}
          cursorSize={135}
          isViscous
          viscous={30}
          iterationsViscous={12}
          iterationsPoisson={16}
          resolution={0.35}
          isBounce={false}
          autoDemo
          autoSpeed={0.5}
          autoIntensity={2.2}
          takeoverDuration={0.25}
          autoResumeDelay={3000}
          autoRampDuration={0.6}
        />
      </div>

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-zertain-dark/20 to-zertain-dark" />

      {/* Split layout */}
      <div className="container-custom relative z-10 py-28 lg:py-0 lg:min-h-screen lg:flex lg:items-center">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center w-full">

          {/* LEFT — Text */}
          <div className="flex flex-col">
            <div className="inline-flex items-center self-start px-4 py-2 rounded-full glass-effect border border-zertain-primary/30 mb-8 animate-fade-down">
              <span className="w-2 h-2 bg-zertain-blue rounded-full mr-2 animate-pulse" />
              <span className="text-white/90 text-sm font-medium">AI-Powered Business Transformation</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-display font-bold text-white mb-6 leading-[1.1] animate-fade-up">
              Transform Your Business with{' '}
              <span className="gradient-text">Intelligent Automation</span>
            </h1>

            <p className="text-lg md:text-xl text-white/70 mb-10 max-w-lg leading-relaxed animate-fade-up animation-delay-200">
              We combine strategy, AI, and automation to modernize how your teams work—driving growth, precision, and speed.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 animate-fade-up animation-delay-400">
              <a
                href="#contact"
                className="group px-8 py-4 rounded-full bg-gradient-to-r from-zertain-primary to-zertain-secondary text-white font-semibold hover:shadow-2xl hover:shadow-zertain-primary/50 transition-all duration-300 hover:scale-105 flex items-center justify-center space-x-2"
              >
                <span>Book a Demo</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#how-it-works"
                className="group px-8 py-4 rounded-full border-2 border-white/20 text-white font-semibold hover:bg-white/10 transition-all duration-300 flex items-center justify-center space-x-2"
              >
                <Play className="w-5 h-5" />
                <span>See How It Works</span>
              </a>
            </div>

            <div className="grid grid-cols-3 gap-4 mt-12 animate-fade-up animation-delay-600">
              <div className="glass-effect rounded-2xl p-5 backdrop-blur-md">
                <div className="text-3xl md:text-4xl font-bold gradient-text mb-1">60%</div>
                <div className="text-white/60 text-xs md:text-sm">Faster Operations</div>
              </div>
              <div className="glass-effect rounded-2xl p-5 backdrop-blur-md">
                <div className="text-3xl md:text-4xl font-bold gradient-text mb-1">3x</div>
                <div className="text-white/60 text-xs md:text-sm">ROI in 6 Months</div>
              </div>
              <div className="glass-effect rounded-2xl p-5 backdrop-blur-md">
                <div className="text-3xl md:text-4xl font-bold gradient-text mb-1">99%</div>
                <div className="text-white/60 text-xs md:text-sm">Client Satisfaction</div>
              </div>
            </div>
          </div>

          {/* RIGHT — Dashboard */}
          <div ref={rightRef} className="relative flex items-center justify-center animate-fade-up animation-delay-400">
            <DashboardCard animate={animate} />
          </div>

        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-white/30 flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-white/50 rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
}
