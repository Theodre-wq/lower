import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface TitleCardSectionProps {
  className?: string;
}

const TitleCardSection = ({ className = '' }: TitleCardSectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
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
        titleRef.current,
        { y: '18vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(
        taglineRef.current,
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

      // SETTLE (30-70%) - hold position

      // EXIT (70-100%)
      scrollTl.fromTo(
        titleRef.current,
        { y: 0, opacity: 1 },
        { y: '-18vh', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        taglineRef.current,
        { opacity: 1 },
        { opacity: 0, ease: 'power2.in' },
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
        { scale: 1 },
        { scale: 1.05, ease: 'none' },
        0.7
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollToMission = () => {
    const missionSection = document.querySelector('#mission');
    if (missionSection) {
      missionSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="title-card"
      className={`section-pinned ${className}`}
    >
      {/* Background */}
      <div
        ref={bgRef}
        className="absolute inset-0 w-full h-full"
        style={{ willChange: 'transform' }}
      >
        <img
          src="/night_sky.jpg"
          alt="Starry night sky over African landscape"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-forest/60 via-transparent to-forest/40" />
        <div className="vignette" />
      </div>

      {/* Twinkling stars layer */}
      <div className="absolute inset-0 animate-twinkle opacity-30">
        <img
          src="/night_sky.jpg"
          alt=""
          className="w-full h-full object-cover"
          style={{ filter: 'brightness(1.3)' }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full px-6 text-center">
        <h2
          ref={titleRef}
          className="font-cinzel text-cream text-[clamp(24px,3.5vw,48px)] tracking-[0.1em] text-shadow-lg"
        >
          NAIBUNGA UPPER CONSERVANCY
        </h2>

        <p
          ref={taglineRef}
          className="mt-6 font-inter text-cream/80 text-lg md:text-xl max-w-xl"
        >
          Protecting wildlife. Empowering people.
        </p>

        <button
          ref={ctaRef}
          onClick={scrollToMission}
          className="mt-10 btn-outline"
        >
          Read our story
        </button>
      </div>
    </section>
  );
};

export default TitleCardSection;
