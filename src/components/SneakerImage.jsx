import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

// Scroll-coupled image. Maps the section's vertical position relative to the
// viewport to translate/rotate/opacity, so the image continuously moves while
// the user scrolls instead of just fading in once.
//
// Direction options:
//   'right'  → enters from far right, sweeps left, exits left
//   'left'   → enters from far left,  sweeps right, exits right
//   'bottom' → rises from below, sails upward and out the top
//   'top'    → drops from above, falls past and out the bottom
export default function SneakerImage({
  src,
  alt = '',
  direction = 'right',
  className = '',
  travel = 220,
  rotate = 10,
  glowColor = 'rgba(204, 255, 0, 0.55)',
}) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  // Compute target axis + range for the chosen direction.
  const horizontal = direction === 'left' || direction === 'right';
  const sign = direction === 'left' || direction === 'top' ? -1 : 1;

  const x = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    horizontal ? [travel * sign, 0, -travel * sign] : [0, 0, 0]
  );
  const y = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    horizontal ? [0, 0, 0] : [travel * sign, 0, -travel * sign]
  );
  const r = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [-rotate * sign, 0, rotate * sign]
  );
  const opacity = useTransform(
    scrollYProgress,
    [0, 0.18, 0.82, 1],
    [0, 1, 1, 0]
  );
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.92, 1, 0.92]);

  return (
    <div ref={ref} className={`relative ${className}`}>
      <motion.div
        style={{ x, y, rotate: r, opacity, scale, willChange: 'transform' }}
        className="relative will-change-transform"
      >
        {/* Soft colored glow behind the sneaker */}
        <div
          aria-hidden
          className="absolute inset-0 -z-10 rounded-[40%] blur-3xl"
          style={{
            background: `radial-gradient(50% 45% at 50% 55%, ${glowColor}, transparent 70%)`,
          }}
        />
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className="w-full select-none drop-shadow-[0_30px_60px_rgba(0,0,0,0.55)]"
          draggable="false"
        />
      </motion.div>
    </div>
  );
}
