import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import AnimatedText from './AnimatedText';

const HERO_IMAGE = '/sneakers/Gemini_Generated_Image_fincg3fincg3finc.png';

export default function Hero() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Subtle parallax: the hero image floats up and fades out as the user
  // scrolls past the hero, so the transition into Feature 1 feels seamless.
  const imageY = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const imageOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.15]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden px-6 sm:px-10"
    >
      {/* Hero sneaker — full-bleed background visual */}
      <motion.div
        style={{ y: imageY, scale: imageScale, opacity: imageOpacity }}
        className="pointer-events-none absolute inset-0 z-0"
      >
        <img
          src={HERO_IMAGE}
          alt="MB.03 sneaker floating in deep space"
          className="h-full w-full select-none object-cover object-center"
          draggable="false"
        />
        {/* Readability gradient — darken edges so headline pops */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/35 to-black/85" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/40" />
      </motion.div>

      {/* Hero copy */}
      <div className="relative z-10 mx-auto max-w-5xl text-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.8 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/30 px-4 py-1.5 text-[11px] uppercase tracking-[0.32em] text-white/90 backdrop-blur"
        >
          <span className="h-2 w-2 animate-pulse rounded-full bg-volt" />
          PUMA × LaMelo Ball — Drop 03
        </motion.p>

        <AnimatedText
          as="h1"
          text="PLAY BEYOND GRAVITY"
          className="font-display text-5xl font-bold leading-[0.95] tracking-tight text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.6)] sm:text-7xl md:text-8xl lg:text-[10rem]"
        />

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-white/90 drop-shadow-[0_2px_10px_rgba(0,0,0,0.6)] sm:text-xl"
        >
          The MB.03 — LaMelo Ball Signature. Built for athletes who refuse to
          play within the rules of physics.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.15, duration: 0.6 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-4"
        >
          <motion.a
            href="#features"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="group relative overflow-hidden rounded-full bg-volt px-9 py-4 text-sm font-semibold uppercase tracking-[0.25em] text-black shadow-glow transition-shadow hover:shadow-glow-strong"
          >
            <span className="relative z-10">Enter the Dimension</span>
            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-magenta via-cyan to-volt opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100" />
          </motion.a>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="rounded-full border border-white/30 bg-black/30 px-9 py-4 text-sm font-semibold uppercase tracking-[0.25em] text-white backdrop-blur hover:bg-white/10"
          >
            Watch the Drop
          </motion.a>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.8 }}
        className="absolute bottom-10 left-1/2 z-10 -translate-x-1/2 text-[10px] uppercase tracking-[0.4em] text-white/70"
      >
        scroll
        <div className="mx-auto mt-2 h-8 w-[1px] origin-top animate-[pulse_2s_ease-in-out_infinite] bg-gradient-to-b from-volt via-cyan to-transparent" />
      </motion.div>
    </section>
  );
}
