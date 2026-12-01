import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

/**
 * ScrollCard — Apple / Linear / Framer-inspired GPU-accelerated scroll card.
 * - Entrance: translateY(80px -> 0), scale(0.95 -> 1), opacity(0 -> 1), blur(8px -> 0)
 * - Duration: 0.8s, Easing: cubic-bezier(0.22, 1, 0.36, 1)
 * - Replays smoothly when scrolling back up and down (viewport once: false)
 * - Continuous scroll-linked parallax, 3D perspective, and center-viewport focus (scale 1.03, surrounding 0.8)
 */
export default function ScrollCard({ children, className = '', index = 0 }) {
  const cardRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'end start'],
  });

  // Smooth parallax & depth without overshoot or bounce
  const parallaxY = useTransform(scrollYProgress, [0, 0.5, 1], [28, 0, -24]);
  const focusScale = useTransform(scrollYProgress, [0.15, 0.5, 0.85], [0.97, 1.03, 0.98]);
  const focusOpacity = useTransform(scrollYProgress, [0.05, 0.35, 0.65, 0.95], [0.65, 1, 1, 0.8]);
  const rotateX = useTransform(scrollYProgress, [0, 0.5, 1], [4, 0, -3]);
  const shadowGlow = useTransform(
    scrollYProgress,
    [0.2, 0.5, 0.8],
    [
      '0 8px 24px rgba(0,0,0,0.35)',
      '0 24px 64px rgba(212,175,55,0.18)',
      '0 10px 28px rgba(0,0,0,0.4)',
    ]
  );

  return (
    <div ref={cardRef} style={{ perspective: '1200px' }} className="h-full">
      <motion.div
        initial={{ opacity: 0, y: 80, scale: 0.95, filter: 'blur(8px)' }}
        whileInView={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
        viewport={{ once: false, amount: 0.18 }}
        transition={{
          duration: 0.8,
          delay: Math.min(index * 0.05, 0.2),
          ease: [0.22, 1, 0.36, 1],
        }}
        style={{
          y: parallaxY,
          scale: focusScale,
          opacity: focusOpacity,
          rotateX,
          boxShadow: shadowGlow,
          transformStyle: 'preserve-3d',
          willChange: 'transform, opacity, filter',
        }}
        className={`h-full rounded-3xl transition-colors duration-500 ${className}`}
      >
        {children}
      </motion.div>
    </div>
  );
}
