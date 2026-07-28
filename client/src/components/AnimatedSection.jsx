import React from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

/**
 * AnimatedSection
 * Elements fade/slide IN when they enter the viewport,
 * and fade/slide OUT when they leave (both directions).
 */
const AnimatedSection = ({
  children,
  className = '',
  delay = 0,
  direction = 'up',   // 'up' | 'down' | 'left' | 'right' | 'none'
  once = false,        // false = animate every time (appear + disappear)
  style = {},
}) => {
  const ref = useRef(null);
  const inView = useInView(ref, {
    once,
    margin: '-80px 0px',
  });

  const offsets = {
    up:    { x: 0,   y: 50 },
    down:  { x: 0,   y: -50 },
    left:  { x: -60, y: 0 },
    right: { x: 60,  y: 0 },
    none:  { x: 0,   y: 0 },
  };

  const { x, y } = offsets[direction] ?? offsets.up;

  return (
    <motion.div
      ref={ref}
      className={className}
      style={style}
      animate={inView ? 'visible' : 'hidden'}
      initial="hidden"
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      variants={{
        visible: { opacity: 1, x: 0, y: 0 },
        hidden:  { opacity: 0, x, y },
      }}
    >
      {children}
    </motion.div>
  );
};

export default AnimatedSection;
