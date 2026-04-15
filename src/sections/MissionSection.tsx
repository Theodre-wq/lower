import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface MissionSectionProps {
  className?: string;
}

const MissionSection = ({ className = '' }: MissionSectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const bodyRefs = useRef<HTMLParagraphElement[]>([]);
  const imageRef = useRef<HTMLDivElement>(null);
  const captionRef = useRef<HTMLSpanElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Headline animation
      gsap.fromTo(
        headlineRef.current,
        { x: '-8vw', opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            end: 'top 55%',
            scrub: true,
          },
        }
      );

      // Body paragraphs stagger
      bodyRefs.current.forEach((p, i) => {
        gsap.fromTo(
          p,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: `top ${75 - i * 5}%`,
              end: `top ${55 - i * 5}%`,
              scrub: true,
            },
          }
        );
      });

      // Image card
      gsap.fromTo(
        imageRef.current,
        { x: '10vw', scale: 0.96, opacity: 0 },
        {
          x: 0,
          scale: 1,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            end: 'top 50%',
            scrub: true,
          },
        }
      );

      // Caption
      gsap.fromTo(
        captionRef.current,
        { y: 10, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 60%',
            end: 'top 45%',
            scrub: true,
          },
        }
      );

      // CTA
      gsap.fromTo(
        ctaRef.current,
        { y: 16, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 55%',
            end: 'top 40%',
            scrub: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollToCommunity = () => {
    const communitySection = document.querySelector('#community');
    if (communitySection) {
      communitySection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="mission"
      className={`relative min-h-screen bg-forest py-20 lg:py-32 ${className}`}
    >
      {/* Bush silhouette at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-32 opacity-10">
        <svg viewBox="0 0 1440 120" className="w-full h-full" preserveAspectRatio="none">
          <path
            fill="currentColor"
            className="text-cream"
            d="M0,120 L0,80 Q100,60 200,80 Q300,100 400,70 Q500,40 600,75 Q700,110 800,60 Q900,30 1000,70 Q1100,110 1200,50 Q1300,20 1440,60 L1440,120 Z"
          />
        </svg>
      </div>

      <div className="relative z-10 w-full px-6 lg:px-12 xl:px-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left column - Text */}
          <div className="max-w-xl">
            <h2
              ref={headlineRef}
              className="font-cinzel text-cream text-[clamp(32px,4vw,56px)] leading-tight"
            >
              THE MISSION
            </h2>

            <div className="mt-8 space-y-6">
              <p
                ref={(el) => { if (el) bodyRefs.current[0] = el; }}
                className="font-inter text-cream/80 text-base lg:text-lg leading-relaxed"
              >
                Naibunga Upper is a community-owned conservancy in Laikipia, Kenya.
                Spanning 16,780 acres, we bring together three community lands—
                Morupusi, Ilpolei, and Munishoi—with a shared vision.
              </p>

              <p
                ref={(el) => { if (el) bodyRefs.current[1] = el; }}
                className="font-inter text-cream/80 text-base lg:text-lg leading-relaxed"
              >
                We exist to protect wildlife and restore rangelands—while creating
                livelihoods for the people who live here.
              </p>

              <p
                ref={(el) => { if (el) bodyRefs.current[2] = el; }}
                className="font-inter text-cream/80 text-base lg:text-lg leading-relaxed"
              >
                From anti-poaching patrols to eco-tourism, every program is led by
                the community, for the community.
              </p>
            </div>

            <button
              ref={ctaRef}
              onClick={scrollToCommunity}
              className="mt-10 font-mono text-sm text-amber uppercase tracking-[0.2em] flex items-center gap-2 hover:gap-4 transition-all"
            >
              Meet the team
              <ArrowRight size={16} />
            </button>
          </div>

          {/* Right column - Image */}
          <div className="relative">
            <div
              ref={imageRef}
              className="relative rounded-lg overflow-hidden shadow-card"
            >
              <img
                src="/ranger_patrol.jpg"
                alt="Conservancy ranger on patrol"
                className="w-full h-[50vh] lg:h-[62vh] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest/40 to-transparent" />
            </div>

            <span
              ref={captionRef}
              className="block mt-4 font-mono text-xs text-muted-sand uppercase tracking-[0.15em]"
            >
              Ranger patrol, Naibunga Upper
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MissionSection;
