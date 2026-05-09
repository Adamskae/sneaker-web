import { motion } from 'framer-motion';
import AnimatedText from './AnimatedText';
import SneakerImage from './SneakerImage';

export default function FeatureSection({
  index,
  id,
  eyebrow,
  title,
  lead,
  body,
  image,
  imageAlt,
  imageDirection = 'right',
  textAlign = 'left',
  accent = '#CCFF00',
}) {
  const isLeft = textAlign === 'left';
  const fromX = isLeft ? -80 : 80;

  return (
    <section
      id={id}
      className="relative flex min-h-screen w-full items-center overflow-hidden px-6 py-24 sm:px-10"
    >
      {/* Subtle vertical gradient over the page bg for readability */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-black/0 via-black/20 to-black/0" />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-12 items-center gap-x-6 gap-y-10">
        {/* TEXT */}
        <motion.div
          initial={{ opacity: 0, x: fromX, filter: 'blur(8px)' }}
          whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className={`col-span-12 ${
            isLeft
              ? 'md:col-span-6 md:col-start-1 md:order-1'
              : 'md:col-span-6 md:col-start-7 md:order-2 md:text-right'
          }`}
        >
          <p
            className="mb-5 inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.5em]"
            style={{ color: accent }}
          >
            <span
              className="inline-block h-[2px] w-10"
              style={{ background: accent }}
            />
            {eyebrow}
          </p>

          <AnimatedText
            as="h2"
            text={title}
            className="font-display text-4xl font-bold leading-[1.05] tracking-tight text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.5)] sm:text-5xl md:text-6xl lg:text-7xl"
          />

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ delay: 0.35, duration: 0.7 }}
            className="mt-6 max-w-xl text-xl font-medium leading-snug text-white sm:text-2xl"
            style={isLeft ? {} : { marginLeft: 'auto' }}
          >
            {lead}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ delay: 0.5, duration: 0.7 }}
            className="mt-5 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg"
            style={isLeft ? {} : { marginLeft: 'auto' }}
          >
            {body}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ delay: 0.6, duration: 0.9, ease: 'easeOut' }}
            className="mt-10 h-[2px] w-40 rounded-full"
            style={{
              background: `linear-gradient(90deg, ${accent}, transparent)`,
              transformOrigin: isLeft ? 'left' : 'right',
              marginLeft: isLeft ? 0 : 'auto',
            }}
          />

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ delay: 0.75, duration: 0.6 }}
            className="mt-5 font-mono text-xs uppercase tracking-[0.4em] text-white/50"
          >
            {String(index + 1).padStart(2, '0')} / 03
          </motion.p>
        </motion.div>

        {/* IMAGE */}
        <div
          className={`col-span-12 ${
            isLeft
              ? 'md:col-span-6 md:col-start-7 md:order-2'
              : 'md:col-span-6 md:col-start-1 md:order-1'
          }`}
        >
          <SneakerImage
            src={image}
            alt={imageAlt}
            direction={imageDirection}
            glowColor={`${accent}55`}
            className="mx-auto max-w-xl"
          />
        </div>
      </div>
    </section>
  );
}
