import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Hero from './components/Hero';
import FeatureSection from './components/FeatureSection';
import Footer from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

const FEATURES = [
  {
    id: 'feature-performance',
    eyebrow: 'MB.03 — Performance',
    title: 'MB.03 Performance',
    lead: 'Engineered for the next dimension of play.',
    body: "A re-tuned upper, dynamic midfoot lockdown and a launch plate built for athletes who never stop accelerating. Every stride feels like takeoff.",
    image: '/sneakers/Gemini_Generated_Image_3um3f43um3f43um3.png',
    imageAlt: 'MB.03 sneaker on cracked asphalt with embers',
    imageDirection: 'right',
    textAlign: 'left',
    accent: '#CCFF00',
  },
  {
    id: 'feature-foam',
    eyebrow: 'Cushioning System',
    title: 'Nitro Foam Tech',
    lead: 'Explosive cushioning. Zero compromise.',
    body: 'Lighter than air, tuned for both vertical and lateral pressure — every step gives back exactly what you put in, then a little extra.',
    image: '/sneakers/Gemini_Generated_Image_hoov01hoov01hoov.png',
    imageAlt: 'MB.03 sneaker engulfed in flames re-entering atmosphere',
    imageDirection: 'left',
    textAlign: 'right',
    accent: '#FF00FF',
  },
  {
    id: 'feature-traction',
    eyebrow: 'Outsole Tech',
    title: 'Space-Age Traction',
    lead: 'Grip the court. Own the galaxy.',
    body: 'Multi-directional rubber pods bite into hardwood and concrete alike. Total command on cuts, pivots and recovery — wherever the game takes you.',
    image: '/sneakers/Gemini_Generated_Image_jug2m1jug2m1jug2.png',
    imageAlt: 'MB.03 product detail card with traction tech callouts',
    imageDirection: 'bottom',
    textAlign: 'left',
    accent: '#00FFFF',
  },
];

export default function App() {
  const wrapperRef = useRef(null);
  const auroraRef = useRef(null);

  useEffect(() => {
    const node = wrapperRef.current;
    const aurora = auroraRef.current;
    if (!node) return undefined;

    const trigger = ScrollTrigger.create({
      trigger: node,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (self) => {
        if (aurora) {
          const hue = self.progress * 220;
          aurora.style.filter = `hue-rotate(${hue}deg) saturate(${1 + self.progress * 0.6})`;
        }
      },
    });

    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', onLoad);

    return () => {
      trigger.kill();
      window.removeEventListener('load', onLoad);
    };
  }, []);

  return (
    <div ref={wrapperRef} className="relative w-full">
      {/* Animated aurora gradient backdrop */}
      <div ref={auroraRef} className="bg-aurora fixed inset-0 -z-20" />
      <div className="bg-blobs -z-10" />

      <main className="relative z-10">
        <Hero />
        <div id="features">
          {FEATURES.map((feature, i) => (
            <FeatureSection key={feature.id} index={i} {...feature} />
          ))}
        </div>
        <Footer />
      </main>
    </div>
  );
}
