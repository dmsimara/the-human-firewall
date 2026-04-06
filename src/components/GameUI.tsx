import React from 'react';
import { ChevronRight, CheckCircle2, XCircle } from 'lucide-react';
import { motion } from 'motion/react';

export type Scene = 'intro' | 'identity' | 'phishing' | 'pretexting' | 'usb' | 'tailgating' | 'social' | 'final' | 'summary';

export interface ChallengeResult {
  success: boolean;
  scoreDelta: number;
  feedback: string;
  tip: string;
}

export const ProgressBar = ({ value, max, label, colorClass = 'bg-cyber-neon-cyan' }: { value: number; max: number; label: string; colorClass?: string }) => {
  const ratio = Math.min(100, Math.max(0, (value / max) * 100));

  return (
    <div className="w-full mb-2">
      <div className="mb-2 flex justify-between text-[11px] font-mono uppercase tracking-[0.18em] text-gray-400">
        <span>{label}</span>
        <span>{Math.round(ratio)}%</span>
      </div>
      <div className="h-2.5 overflow-hidden rounded-full border border-gray-700 bg-gray-900">
        <motion.div
          className={`h-full ${colorClass}`}
          initial={{ width: 0 }}
          animate={{ width: `${ratio}%` }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
};

export const CyberButton = ({
  onClick,
  children,
  variant = 'primary',
  className = '',
  disabled = false,
  type = 'button',
}: {
  onClick?: () => void;
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'danger' | 'success';
  className?: string;
  disabled?: boolean;
  type?: 'button' | 'submit';
}) => {
  const variants = {
    primary: 'border-cyber-neon-cyan text-cyber-neon-cyan hover:bg-cyber-neon-cyan/10 focus-visible:ring-cyber-neon-cyan/70',
    secondary: 'border-cyber-neon-magenta text-cyber-neon-magenta hover:bg-cyber-neon-magenta/10 focus-visible:ring-cyber-neon-magenta/70',
    danger: 'border-cyber-neon-red text-cyber-neon-red hover:bg-cyber-neon-red/10 focus-visible:ring-cyber-neon-red/70',
    success: 'border-cyber-neon-lime text-cyber-neon-lime hover:bg-cyber-neon-lime/10 focus-visible:ring-cyber-neon-lime/70',
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`px-5 py-3 text-sm sm:text-base border font-mono uppercase tracking-[0.18em] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-cyber-bg ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
};

export const Card = ({ children, className = '', style }: { children: React.ReactNode; className?: string; style?: React.CSSProperties }) => (
  <div className={`rounded-xl border border-gray-800 bg-cyber-card p-4 sm:p-6 shadow-2xl ${className}`} style={style}>
    {children}
  </div>
);

export const FeedbackOverlay = ({ result, onNext }: { result: ChallengeResult; onNext: () => void }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.96 }}
    animate={{ opacity: 1, scale: 1 }}
    className="absolute inset-0 z-50 flex items-center justify-center bg-cyber-bg/90 p-4 sm:p-6"
  >
    <Card className="w-full max-w-lg text-center border-2" style={{ borderColor: result.success ? '#39ff14' : '#ff3131' }}>
      <div className="mb-4 flex justify-center">
        {result.success ? <CheckCircle2 className="h-16 w-16 text-cyber-neon-lime" /> : <XCircle className="h-16 w-16 text-cyber-neon-red" />}
      </div>
      <h2 className={`mb-2 text-2xl font-bold ${result.success ? 'text-cyber-neon-lime' : 'text-cyber-neon-red'}`}>
        {result.success ? 'Great Decision' : 'Threat Triggered'}
      </h2>
      <p className="mb-5 text-gray-200">{result.feedback}</p>

      <div className="mb-6 rounded-lg border border-gray-700 bg-gray-900/60 p-4 text-left">
        <p className="mb-1 text-xs font-mono uppercase tracking-[0.16em] text-cyber-neon-cyan">Real-world takeaway</p>
        <p className="text-sm text-gray-300">{result.tip}</p>
      </div>

      <CyberButton onClick={onNext} variant={result.success ? 'success' : 'danger'} className="w-full">
        Continue Mission <ChevronRight className="ml-2 inline h-4 w-4" />
      </CyberButton>
    </Card>
  </motion.div>
);
