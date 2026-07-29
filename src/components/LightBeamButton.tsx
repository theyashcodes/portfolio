import React from 'react';
import { motion } from 'framer-motion';

export interface LightBeamButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'onDrag' | 'onDragStart' | 'onDragEnd' | 'onAnimationStart'> {
  children: React.ReactNode;
  className?: string;
  gradientColors?: [string, string, string]; // Optional custom gradient colors
  onClick?: () => void;
}

/**
 * LightBeamButton
 * 
 * A high-performance button with a rotating light beam border effect.
 * Uses CSS @property for smooth gradient rotation animations on the border.
 * Structured with self-contained styles to avoid Tailwind dependencies.
 */
export const LightBeamButton: React.FC<LightBeamButtonProps> = ({ 
  children, 
  className, 
  onClick,
  gradientColors = ["#00f2fe", "#0070f3", "#7928ca"], // Default Cyan -> Blue -> Violet
  ...props 
}) => {
  // Construct the gradient string dynamically based on props
  const gradientString = `conic-gradient(from var(--gradient-angle), transparent 0%, ${gradientColors[0]} 40%, ${gradientColors[1]} 50%, transparent 60%, transparent 100%)`;

  // Create a glow style based on the middle gradient color (e.g. 30% and 50% opacity glows)
  const glowColor = gradientColors[1];

  return (
    <>
      <style>{`
        @property --gradient-angle {
          syntax: "<angle>";
          initial-value: 0deg;
          inherits: false;
        }
        @keyframes border-spin {
          from { --gradient-angle: 0deg; }
          to { --gradient-angle: 360deg; }
        }
        .animate-border-spin {
          animation: border-spin 2s linear infinite;
        }
        .light-beam-btn {
          position: relative;
          isolation: isolate;
          overflow: hidden;
          border-radius: 9999px;
          background-color: #070708;
          color: #ffffff;
          font-size: 14px;
          font-weight: 500;
          padding: 12px 32px;
          transition: all 0.3s ease;
          border: none;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 0 20px -5px var(--glow-color-inactive);
        }
        .light-beam-btn:hover {
          background-color: #121214;
          box-shadow: 0 0 25px -3px var(--glow-color-active);
        }
        .light-beam-btn-inner {
          position: absolute;
          inset: 1px;
          z-index: -10;
          border-radius: 9999px;
          background-color: #070708;
          transition: background-color 0.3s ease;
        }
        .light-beam-btn:hover .light-beam-btn-inner {
          background-color: #121214;
        }
        .light-beam-border {
          position: absolute;
          inset: 0;
          z-index: -10;
          border-radius: 9999px;
          padding: 1px;
        }
        .light-beam-shine {
          position: absolute;
          inset: 0;
          z-index: -10;
          background: radial-gradient(circle at 50% 0%, var(--glow-color-shine) 0%, transparent 60%);
          opacity: 0;
          transition: opacity 0.5s ease;
        }
        .light-beam-btn:hover .light-beam-shine {
          opacity: 1;
        }
        .light-beam-content {
          position: relative;
          z-index: 10;
          display: flex;
          align-items: center;
          gap: 8px;
        }
      `}</style>
      
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={onClick}
        className={`light-beam-btn ${className || ''}`}
        style={{ 
          '--glow-color-inactive': `${glowColor}44`,
          '--glow-color-active': `${glowColor}88`,
          '--glow-color-shine': `${glowColor}33`,
        } as React.CSSProperties}
        {...props}
      >
        <span className="light-beam-content">{children}</span>
        
        {/* Gradient Border Simulation */}
        <div 
          className="light-beam-border animate-border-spin" 
          style={{ 
            '--gradient-angle': '0deg',
            background: gradientString
          } as React.CSSProperties} 
        />
        
        {/* Inner Background (keeps text readable) */}
        <div className="light-beam-btn-inner" />
        
        {/* Shine Effect Overlay */}
        <div className="light-beam-shine" />
      </motion.button>
    </>
  );
};

export default LightBeamButton;
