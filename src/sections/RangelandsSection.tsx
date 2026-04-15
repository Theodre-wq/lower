import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Beef, ClipboardList, Flame } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface RangelandsSectionProps {
  className?: string;
}

const programs = [
  {
    icon: Beef,
    title: 'Planned Grazing',
    description:
      'Rotational herds restore grass cover and reduce conflict between livestock and wildlife.',
  },
  {
    icon: ClipboardList,
    title: 'Grassland Monitoring',
    description:
      'Community rangers track vegetation health monthly, ensuring data-driven management decisions.',
  },
  {
    icon: Flame,
    title: 'Fire & Invasives',
    description:
      'Controlled burns and removal of invasive species like Opuntia restore native ecosystems.',
  },
];

const RangelandsSection = ({ className = '' }: RangelandsSectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const cardRefs = useRef<HTMLDivElement[]>([]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Headline animation
      gsap.fromTo(
        headlineRef.current,
        { x: '-6vw', opacity: 0 },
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

      // Cards stagger
      cardRefs.current.forEach((card, i) => {
        gsap.fromTo(
          card,
          { y: 40, opacity: 0, scale: 0.98 },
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
      id="rangelands"
      className={`relative min-h-screen bg-forest py-20 lg:py-32 ${className}`}
    >
      {/* Bush silhouette at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-32 opacity-10">
        <svg viewBox="0 0 1440 120" className="w-full h-full" preserveAspectRatio="none">
          <path
            fill="currentColor"
            className="text-cream"
            d="M0,120 L0,80 Q150,50 300,80 Q450,110 600,60 Q750,30 900,70 Q1050,110 1200,50 Q1350,20 1440,60 L1440,120 Z"
          />
        </svg>
      </div>

      <div className="relative z-10 w-full px-6 lg:px-12 xl:px-20">
        {/* Headline */}
        <h2
          ref={headlineRef}
          className="font-cinzel text-cream text-[clamp(32px,4vw,56px)] leading-tight text-center mb-16 lg:mb-24"
        >
          RANGELANDS MANAGEMENT
        </h2>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">
          {programs.map((program, index) => (
            <div
              key={program.title}
              ref={(el) => { if (el) cardRefs.current[index] = el; }}
              className="group relative bg-cream/5 backdrop-blur-sm rounded-xl p-8 border border-cream/10 hover:border-amber/30 transition-all duration-300 hover:-translate-y-1.5"
            >
              {/* Icon */}
              <div className="w-14 h-14 rounded-full bg-amber/10 flex items-center justify-center mb-6 group-hover:bg-amber/20 transition-colors">
                <program.icon className="w-7 h-7 text-amber" strokeWidth={1.5} />
              </div>

              {/* Title */}
              <h3 className="font-cinzel text-cream text-xl mb-4">
                {program.title}
              </h3>

              {/* Description */}
              <p className="font-inter text-cream/70 text-sm leading-relaxed">
                {program.description}
              </p>

              {/* Hover glow */}
              <div className="absolute inset-0 rounded-xl bg-amber/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RangelandsSection;
