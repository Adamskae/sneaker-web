import { motion } from 'framer-motion';

const container = {
  hidden: { opacity: 0 },
  visible: (delay = 0) => ({
    opacity: 1,
    transition: { staggerChildren: 0.03, delayChildren: delay },
  }),
};

const child = {
  hidden: { opacity: 0, y: 24, rotateX: -45 },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: { type: 'spring', damping: 14, stiffness: 220 },
  },
};

export default function AnimatedText({
  text,
  className = '',
  as: Tag = 'h2',
  once = true,
  delay = 0,
}) {
  const MotionTag = motion[Tag] || motion.div;
  return (
    <MotionTag
      className={className}
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount: 0.4 }}
      custom={delay}
      aria-label={text}
      style={{ perspective: 600 }}
    >
      {text.split('').map((char, i) => (
        <motion.span
          key={`${char}-${i}`}
          variants={child}
          style={{ display: 'inline-block', whiteSpace: 'pre' }}
        >
          {char}
        </motion.span>
      ))}
    </MotionTag>
  );
}
