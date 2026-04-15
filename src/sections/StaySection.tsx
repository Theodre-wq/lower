import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface StaySectionProps {
  className?: string;
}

const StaySection = ({ className = '' }: StaySectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const sublineRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=120%',
          pin: true,
          scrub: 0.6,
        },
      });

      // ENTRANCE (0-30%)
      scrollTl.fromTo(
        bgRef.current,
        { scale: 1.06, opacity: 0.8 },
        { scale: 1, opacity: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(
        labelRef.current,
        { y: '-6vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(
        headlineRef.current,
        { y: '16vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.02
      );

      scrollTl.fromTo(
        sublineRef.current,
        { y: '10vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.08
      );

      scrollTl.fromTo(
        ctaRef.current,
        { y: '8vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.12
      );

      // SETTLE (30-70%) - hold

      // EXIT (70-100%)
      scrollTl.fromTo(
        headlineRef.current,
        { y: 0, opacity: 1 },
        { y: '-10vh', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        sublineRef.current,
        { opacity: 1 },
        { opacity: 0, ease: 'power2.in' },
        0.72
      );

      scrollTl.fromTo(
        ctaRef.current,
        { opacity: 1 },
        { opacity: 0, ease: 'power2.in' },
        0.72
      );

      scrollTl.fromTo(
        labelRef.current,
        { opacity: 1 },
        { opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        bgRef.current,
        { y: 0, scale: 1 },
        { y: '-10vh', scale: 1.05, ease: 'none' },
        0.7
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="stay"
      className={`section-pinned ${className}`}
    >
      {/* Background */}
      <div
        ref={bgRef}
        className="absolute inset-0 w-full h-full"
        style={{ willChange: 'transform' }}
      >
        <img
          src="/lodge_night.jpg"
          alt="Star beds under the African night sky"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-forest/40" />
        <div className="vignette" />
      </div>

      {/* Twinkling effect */}
      <div className="absolute inset-0 animate-twinkle opacity-20">
        <img
          src="/lodge_night.jpg"
          alt=""
          className="w-full h-full object-cover"
          style={{ filter: 'brightness(1.4)' }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full px-6 text-center">
        {/* Label */}
        <span
          ref={labelRef}
          className="absolute top-[8vh] left-[6vw] font-mono text-xs text-cream/70 uppercase tracking-[0.2em]"
        >
          Stay
        </span>

        <h2
          ref={headlineRef}
          className="font-cinzel text-cream text-[clamp(36px,5vw,72px)] leading-tight text-shadow-lg"
        >
          SLEEP UNDER THE STARS
        </h2>

        <p
          ref={sublineRef}
          className="mt-6 font-inter text-cream/80 text-lg md:text-xl max-w-lg"
        >
          Eco-lodges and star beds run by the community.
        </p>

        <button
          ref={ctaRef}
          className="mt-10 btn-primary"
          onClick={() => {
            const section = document.querySelector('#visit');
            if (section) section.scrollIntoView({ behavior: 'smooth' });
          }}
        >
          View lodges
        </button>
      </div>
    </section>
  );
};

export default StaySection;
