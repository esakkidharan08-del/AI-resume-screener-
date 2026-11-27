import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

interface ScoreGaugeProps {
  /** 0 - 100 fit score */
  value: number;
  size?: number;
  stroke?: number;
  label?: string;
  /** render the numeric value in the center */
  showValue?: boolean;
}

/** Threshold tiers are the single source of the score color, used by the arc,
 *  the numerals and the chips across the app, so a color always means a tier. */
export const scoreTier = (score: number): { tone: string; label: string } => {
  if (score >= 80) return { tone: 'var(--ok-text)', label: 'Strong match' };
  if (score >= 60) return { tone: 'var(--warn-text)', label: 'Partial match' };
  return { tone: 'var(--bad-text)', label: 'Weak match' };
};

/** Count a number up from 0 once it is on screen; jumps instantly when the
 *  viewer prefers reduced motion. */
const useCountUp = (target: number, enabled: boolean) => {
  const [n, setN] = useState(enabled ? 0 : target);
  const raf = useRef<number | null>(null);

  useEffect(() => {
    if (!enabled) {
      setN(target);
      return;
    }
    const start = performance.now();
    const duration = 900;
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setN(target * eased);
      if (t < 1) raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
    return () => {
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, [target, enabled]);

  return n;
};

export const ScoreGauge: React.FC<ScoreGaugeProps> = ({
  value,
  size = 132,
  stroke = 11,
  label,
  showValue = true,
}) => {
  const reduce = useReducedMotion();
  const animated = useCountUp(value, !reduce);
  const tier = scoreTier(value);

  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.max(0, Math.min(100, animated));
  const offset = circumference - (clamped / 100) * circumference;

  return (
    <div
      className="relative inline-flex items-center justify-center"
      style={{ width: size, height: size }}
      role="img"
      aria-label={`Fit score ${value.toFixed(1)} percent, ${tier.label}`}
    >
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--bg-elevated)"
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={tier.tone}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: reduce ? 'none' : 'stroke-dashoffset 0.1s linear' }}
        />
      </svg>
      {showValue && (
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-mono font-bold text-[var(--text-heading)] leading-none" style={{ fontSize: size * 0.24 }}>
            {animated.toFixed(animated < 100 ? 1 : 0)}
          </span>
          <span className="font-mono text-[10px] text-[var(--text-muted)] mt-1">/ 100</span>
          {label && <span className="text-[10px] text-[var(--text-secondary)] mt-1 font-medium">{label}</span>}
        </div>
      )}
    </div>
  );
};
