import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface CommunitySectionProps {
  className?: string;
}

const CommunitySection = ({ className = '' }: CommunitySectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const bodyRefs = useRef<HTMLParagraphElement[]>([]);
  const imageRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
        },
      });

      // ENTRANCE (0-30%)
      scrollTl.fromTo(
        bgRef.current,
        { opacity: 0, scale: 1.02 },
        { opacity: 1, scale: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(
        headlineRef.current,
        { x: '-12vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0
      );

      bodyRefs.current.forEach((p, i) => {
        scrollTl.fromTo(
          p,
          { y: '6vh', opacity: 0 },
          { y: 0, opacity: 1, ease: 'none' },
          0.05 + i * 0.03
        );
      });

      scrollTl.fromTo(
        imageRef.current,
        { x: '12vw', scale: 0.97, opacity: 0 },
        { x: 0, scale: 1, opacity: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(
        ctaRef.current,
        { y: '6vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.15
      );

      // SETTLE (30-70%) - hold

      // EXIT (70-100%)
      scrollTl.fromTo(
        headlineRef.current,
        { y: 0, opacity: 1 },
        { y: '-8vh', opacity: 0, ease: 'power2.in' },
        0.7
      );

      bodyRefs.current.forEach((p) => {
        scrollTl.fromTo(
          p,
          { opacity: 1 },
          { opacity: 0, ease: 'power2.in' },
          0.72
        );
      });

      scrollTl.fromTo(
        imageRef.current,
        { x: 0, opacity: 1 },
        { x: '6vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        ctaRef.current,
        { opacity: 1 },
        { opacity: 0, ease: 'power2.in' },
        0.72
      );

      // Background transition back to forest feel
      scrollTl.fromTo(
        bgRef.current,
        { opacity: 1 },
        { opacity: 0.9, ease: 'none' },
        0.9
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="community"
      className={`section-pinned ${className}`}
    >
      {/* Background */}
      <div
        ref={bgRef}
        className="absolute inset-0 w-full h-full bg-sand"
        style={{ willChange: 'opacity, transform' }}
      >
        <div className="absolute inset-0 opacity-5">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <filter id="noise">
              <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="4" />
            </filter>
            <rect width="100%" height="100%" filter="url(#noise)" />
          </svg>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 flex items-center h-full px-6 lg:px-12 xl:px-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center w-full">
          {/* Left column - Text */}
          <div className="max-w-xl">
            <h2
              ref={headlineRef}
              className="font-cinzel text-[#2A2218] text-[clamp(32px,4vw,56px)] leading-tight"
            >
              ROOTED IN COMMUNITY
            </h2>

            <div className="mt-8 space-y-6">
              <p
                ref={(el) => { if (el) bodyRefs.current[0] = el; }}
                className="font-inter text-[#2A2218]/80 text-base lg:text-lg leading-relaxed"
              >
                The conservancy is owned by the people of Morupusi, Ilpolei, and
                Munishoi—three group ranches united by a common purpose.
              </p>

              <p
                ref={(el) => { if (el) bodyRefs.current[1] = el; }}
                className="font-inter text-[#2A2218]/80 text-base lg:text-lg leading-relaxed"
              >
                Our people are Mukogodo Maasai, predominantly agro-pastoralists who
                have lived alongside wildlife for generations.
              </p>

              <p
                ref={(el) => { if (el) bodyRefs.current[2] = el; }}
                className="font-inter text-[#2A2218]/80 text-base lg:text-lg leading-relaxed"
              >
                Together, we manage rangelands, run eco-tourism, and protect what
                matters—ensuring that conservation benefits flow directly to the
                community.
              </p>
            </div>

            <button
              ref={ctaRef}
              className="mt-10 btn-primary"
              onClick={() => {
                const section = document.querySelector('#impact');
                if (section) section.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Meet the community
            </button>
          </div>

          {/* Right column - Image */}
          <div className="relative">
            <div
              ref={imageRef}
              className="relative rounded-lg overflow-hidden shadow-card"
            >
              <img
                src="/community_manyatta.jpg"
                alt="Maasai community gathering"
                className="w-full h-[45vh] lg:h-[58vh] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
            </div>

            <span className="block mt-4 font-mono text-xs text-[#2A2218]/60 uppercase tracking-[0.15em]">
              Community meeting, Morupusi
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CommunitySection;
