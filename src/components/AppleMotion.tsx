import React from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

/**
 * Apple-style scroll progress bar pinned to the very top of the viewport.
 */
export const ScrollProgressBar: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[3px] z-[60] origin-left bg-gradient-to-r from-[#003B73] via-[#16599A] to-[#D71920]"
    />
  );
};

interface AppleRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
}

/**
 * Apple-style viewport reveal with gentle upward float, scale clarity, and smooth cubic-bezier easing.
 */
export const AppleReveal: React.FC<AppleRevealProps> = ({
  children,
  className = '',
  delay = 0,
  yOffset = 36,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{
        duration: 0.65,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface ScrollChapterProps {
  id: string;
  children: React.ReactNode;
  className?: string;
}

/**
 * Wraps each full section with a subtle Apple-like entrance scale/opacity transition tied to scroll.
 */
export const ScrollChapter: React.FC<ScrollChapterProps> = ({
  id,
  children,
  className = '',
}) => {
  const ref = React.useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'start 0.65'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    mass: 0.25,
  });

  const opacity = useTransform(smoothProgress, [0, 1], [0.7, 1]);
  const y = useTransform(smoothProgress, [0, 1], [24, 0]);

  return (
    <motion.section
      ref={ref}
      id={id}
      style={{ opacity, y }}
      className={`scroll-mt-20 ${className}`}
    >
      {children}
    </motion.section>
  );
};
