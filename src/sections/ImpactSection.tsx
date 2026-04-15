import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ImpactSectionProps {
  className?: string;
}

const stats = [
  {
    value: '12,700',
    unit: 'ha',
    label: 'Conservation Zone',
    description: 'Under active management for wildlife protection',
  },
  {
    value: '28',
    unit: '',
    label: 'Rangers',
    description: 'Community-employed scouts patrolling daily',
  },
  {
    value: '3',
    unit: '',
    label: 'Group Ranches',
    description: 'Shared governance and benefit-sharing',
  },
];

const ImpactSection = ({ className = '' }: ImpactSectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const statRefs = useRef<HTMLDivElement[]>([]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Headline animation
      gsap.fromTo(
        headlineRef.current,
        { y: 24, opacity: 0 },
        {
          y: 0,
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

      // Stats stagger
      statRefs.current.forEach((stat, i) => {
        gsap.fromTo(
          stat,
          { y: 30, opacity: 0, scale: 0.98 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.6,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: `top ${70 - i * 8}%`,
              end: `top ${50 - i * 8}%`,
              scrub: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="impact"
      className={`relative min-h-screen bg-forest py-20 lg:py-32 ${className}`}
    >
      {/* Background landscape */}
      <div className="absolute inset-0 opacity-10">
        <img
          src="/landscape_acacia.jpg"
          alt=""
          className="w-full h-full object-cover"
        />
      </div>

      <div className="relative z-10 w-full px-6 lg:px-12 xl:px-20">
        {/* Headline */}
        <h2
          ref={headlineRef}
          className="font-cinzel text-cream text-[clamp(32px,4vw,56px)] leading-tight text-center mb-16 lg:mb-24"
        >
          CONSERVATION IMPACT
        </h2>

        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12 max-w-5xl mx-auto">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              ref={(el) => { if (el) statRefs.current[index] = el; }}
              className="text-center"
            >
              {/* Number */}
              <div className="font-cinzel text-amber text-[clamp(48px,6vw,80px)] leading-none">
                {stat.value}
                <span className="text-cream text-[clamp(24px,3vw,40px)]">
                  {stat.unit}
                </span>
              </div>

              {/* Label */}
              <div className="mt-4 font-mono text-sm text-cream uppercase tracking-[0.15em]">
                {stat.label}
              </div>

              {/* Description */}
              <p className="mt-3 font-inter text-cream/60 text-sm max-w-xs mx-auto">
                {stat.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ImpactSection;
