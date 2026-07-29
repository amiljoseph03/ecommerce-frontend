import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiInstagram,
  FiFacebook,
  FiMapPin,
  FiChevronLeft,
  FiChevronRight,
} from 'react-icons/fi';
import { SiPinterest } from 'react-icons/si';

const slides = [
  {
    id: 's1',
    bg: 'https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=2000&q=80',
    tagline: 'NEW ARRIVALS',
    title: 'Handcrafted Leather Goods',
    subtitle: 'for Discerning Tastes',
    desc: 'Discover artisanal pieces crafted from premium materials with timeless design and exceptional durability.',
  },
  {
    id: 's2',
    bg: 'https://images.unsplash.com/photo-1533777324565-a040eb52fac2?auto=format&fit=crop&w=2000&q=80',
    tagline: 'LIMITED EDITION',
    title: 'Elevated Home Essentials',
    subtitle: 'In Rich Warm Tones',
    desc: 'Curated selections to elevate your living spaces with warm, luxurious finishes and modern aesthetics.',
  },
  {
    id: 's3',
    bg: 'https://images.unsplash.com/photo-1505691723518-36a2a3f0f1a7?auto=format&fit=crop&w=2000&q=80',
    tagline: 'EXCLUSIVE',
    title: 'Modern Craftsmanship',
    subtitle: 'Meets Timeless Style',
    desc: 'Signature pieces blending contemporary silhouettes with expert craftsmanship passed down through generations.',
  },
  {
    id: 's4',
    bg: 'https://images.unsplash.com/photo-1508057198894-247b23fe5ade?auto=format&fit=crop&w=2000&q=80',
    tagline: 'CURATED COLLECTION',
    title: 'Designed For Quiet Luxury',
    subtitle: 'And Ultimate Comfort',
    desc: 'Subtle details and ultra-premium materials—thoughtfully made to be cherished for a lifetime.',
  },
];

const socialLinks = [
  { icon: <FiInstagram />, label: 'Instagram', href: '#' },
  { icon: <FiFacebook />, label: 'Facebook', href: '#' },
  { icon: <SiPinterest />, label: 'Pinterest', href: '#' },
  { icon: <FiMapPin />, label: 'Location', href: '#' },
];

const DURATION = 5000; // 5 seconds per slide

const Hero = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, DURATION);

    return () => clearInterval(interval);
  }, [activeIndex]);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % slides.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const currentSlide = slides[activeIndex];

  return (
    <section className="relative h-dvh w-full overflow-hidden bg-black text-white">
      {/* 1. Fullscreen Background Image Slider with Cross-Fade */}
      <AnimatePresence mode="popLayout">
        <motion.div
          key={currentSlide.id}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${currentSlide.bg})` }}
        />
      </AnimatePresence>

      {/* 2. Dark Gradient Overlays for Visual Contrast */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/50 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/40" />

      {/* 3. Floating Social Media Links Bar (Left Side on Desktop) */}
      <div className="absolute left-8 top-1/2 z-20 hidden -translate-y-1/2 flex-col gap-4 lg:flex">
        {socialLinks.map((item) => (
          <a
            key={item.label}
            href={item.href}
            aria-label={item.label}
            className="group flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-black/30 text-lg text-slate-200 backdrop-blur-md transition-all hover:border-amber-300 hover:bg-amber-400 hover:text-black"
          >
            {item.icon}
          </a>
        ))}
        <div className="mx-auto h-12 w-[1px] bg-white/20" />
      </div>

      {/* 4. Main Text Overlay Content */}
      <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-end px-6 pb-24 pt-20 lg:justify-center lg:px-16 lg:pb-0">
        <div className="max-w-2xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="flex flex-col gap-5"
            >
              {/* Tagline */}
              <span className="inline-block w-fit rounded-full border border-amber-300/30 bg-amber-400/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-amber-300 backdrop-blur-sm">
                {currentSlide.tagline}
              </span>

              {/* Title & Subtitle */}
              <h1 className="font-serif text-4xl leading-[1.15] text-white sm:text-6xl lg:text-7xl">
                {currentSlide.title} <br />
                <span className="text-amber-300/90">
                  {currentSlide.subtitle}
                </span>
              </h1>

              {/* Description */}
              <p className="max-w-xl text-base font-light leading-relaxed text-slate-300 sm:text-lg">
                {currentSlide.desc}
              </p>

              {/* Action Buttons */}
              {/* <div className="mt-3 flex flex-wrap items-center gap-4">
                <button className="rounded-full bg-amber-400 px-8 py-3.5 text-sm font-semibold tracking-wide text-black shadow-lg shadow-amber-400/20 transition hover:bg-amber-300 hover:shadow-amber-300/30">
                  Shop Collection
                </button>
                <button className="rounded-full border border-white/25 bg-black/20 px-8 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition hover:border-white hover:bg-white/10">
                  Explore Craft
                </button>
              </div> */}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* 5. Bottom Navigation Controls & Animated Progress Bar */}
      <div className="absolute bottom-8 left-0 right-0 z-20 mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-16">
        {/* Carousel Indicators with Animated Progress Line */}
        <div className="flex items-center gap-3">
          {slides.map((slide, index) => (
            <button
              key={slide.id}
              onClick={() => setActiveIndex(index)}
              className="group relative h-1.5 overflow-hidden rounded-full bg-white/20 transition-all duration-300"
              style={{ width: index === activeIndex ? '3.5rem' : '1.25rem' }}
              aria-label={`Go to slide ${index + 1}`}
            >
              {index === activeIndex && (
                <motion.div
                  key={activeIndex}
                  initial={{ width: '0%' }}
                  animate={{ width: '100%' }}
                  transition={{ duration: DURATION / 1000, ease: 'linear' }}
                  className="h-full bg-amber-300"
                />
              )}
            </button>
          ))}
        </div>

        {/* Manual Arrow Controls */}
        <div className="flex items-center gap-3">
          <button
            onClick={handlePrev}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-black/40 text-white backdrop-blur-md transition hover:border-white hover:bg-white/20"
            aria-label="Previous slide"
          >
            <FiChevronLeft className="text-xl" />
          </button>
          <button
            onClick={handleNext}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-black/40 text-white backdrop-blur-md transition hover:border-white hover:bg-white/20"
            aria-label="Next slide"
          >
            <FiChevronRight className="text-xl" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
