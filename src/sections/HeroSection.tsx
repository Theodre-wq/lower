import { useEffect, useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  className?: string;
}

const HeroSection = ({ className = '' }: HeroSectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const sublineRef = useRef<HTMLParagraphElement>(null);

  // Auto-play entrance animation
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });

      // Background zoom
      tl.fromTo(
        bgRef.current,
        { scale: 1.08 },
        { scale: 1, duration: 2.2 }
      );

      // Headline animation
      tl.fromTo(
        headlineRef.current?.querySelectorAll('.headline-line') || [],
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.12 },
        0.4
      );

      // Subline
      tl.fromTo(
        sublineRef.current,
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6 },
        0.8
      );

      // CTA group
      tl.fromTo(
        ctaRef.current,
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6 },
        1
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Scroll-driven exit animation
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
          onLeaveBack: () => {
            // Reset elements when scrolling back to top
            gsap.set(headlineRef.current?.querySelectorAll('.headline-line') || [], {
              y: 0,
              opacity: 1,
            });
            gsap.set(ctaRef.current, { y: 0, opacity: 1 });
            gsap.set(sublineRef.current, { y: 0, opacity: 1 });
            gsap.set(bgRef.current, { scale: 1, y: 0 });
          },
        },
      });

      // EXIT animation (70-100%)
      scrollTl.fromTo(
        headlineRef.current?.querySelectorAll('.headline-line') || [],
        { y: 0, opacity: 1 },
        { y: '-22vh', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        sublineRef.current,
        { y: 0, opacity: 1 },
        { y: '-15vh', opacity: 0, ease: 'power2.in' },
        0.72
      );

      scrollTl.fromTo(
        ctaRef.current,
        { y: 0, opacity: 1 },
        { y: '10vh', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        bgRef.current,
        { scale: 1, y: 0 },
        { scale: 1.06, y: '-6vh', ease: 'none' },
        0.7
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollToNext = () => {
    const nextSection = document.querySelector('#title-card');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      className={`section-pinned ${className}`}
    >
      {/* Background Image */}
      <div
        ref={bgRef}
        className="absolute inset-0 w-full h-full"
        style={{ willChange: 'transform' }}
      >
        <img
          src="/hero_elephant.jpg"
          alt="Moonlit elephant in the African bush"
          className="w-full h-full object-cover"
        />
        <div className="vignette" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full px-6">
        {/* Headline */}
        <div ref={headlineRef} className="text-center">
          <h1 className="font-cinzel text-cream text-shadow-lg">
            <span className="headline-line block text-[clamp(36px,6vw,80px)] leading-[1.05]">
              NAIBUNGA
            </span>
            <span className="headline-line block text-[clamp(28px,4.5vw,60px)] leading-[1.1] mt-2">
              UPPER CONSERVANCY
            </span>
          </h1>
        </div>

        {/* Subline */}
        <p
          ref={sublineRef}
          className="mt-6 font-inter text-cream/80 text-lg md:text-xl tracking-wide"
        >
          Community-owned. Wild at heart.
        </p>

        {/* CTA Group */}
        <div
          ref={ctaRef}
          className="absolute bottom-[7vh] left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
        >
          <span className="font-mono text-xs text-cream/60 uppercase tracking-[0.2em]">
            Discover the Night
          </span>
          <button
            onClick={scrollToNext}
            className="btn-primary flex items-center gap-2"
          >
            Explore
            <ChevronDown size={18} />
          </button>
          <span className="font-inter text-xs text-cream/50">
            Scroll to enter
          </span>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
