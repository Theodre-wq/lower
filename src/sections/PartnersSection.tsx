import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface PartnersSectionProps {
  className?: string;
}

const partners = [
  { name: 'Northern Rangelands Trust', abbr: 'NRT' },
  { name: 'Kenya Wildlife Service', abbr: 'KWS' },
  { name: 'Laikipia County Government', abbr: 'LCG' },
  { name: 'Laikipia Wildlife Forum', abbr: 'LWF' },
  { name: 'African Wildlife Foundation', abbr: 'AWF' },
  { name: 'Space for Giants', abbr: 'SFG' },
];

const PartnersSection = ({ className = '' }: PartnersSectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const partnerRefs = useRef<HTMLDivElement[]>([]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Headline animation
      gsap.fromTo(
        headlineRef.current,
        { y: 18, opacity: 0 },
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

      // Partners stagger
      partnerRefs.current.forEach((partner, i) => {
        gsap.fromTo(
          partner,
          { y: 16, opacity: 0 },
          {
            y: 0,
            opacity: 0.75,
            duration: 0.5,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: `top ${70 - i * 5}%`,
              end: `top ${55 - i * 5}%`,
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
      id="partners"
      className={`relative min-h-[60vh] bg-forest py-20 lg:py-28 ${className}`}
    >
      <div className="relative z-10 w-full px-6 lg:px-12 xl:px-20">
        {/* Headline */}
        <h2
          ref={headlineRef}
          className="font-cinzel text-cream text-[clamp(28px,3vw,42px)] leading-tight text-center mb-12 lg:mb-16"
        >
          PARTNERS
        </h2>

        {/* Partners grid */}
        <div className="flex flex-wrap justify-center gap-8 lg:gap-12 max-w-4xl mx-auto">
          {partners.map((partner, index) => (
            <div
              key={partner.name}
              ref={(el) => { if (el) partnerRefs.current[index] = el; }}
              className="group flex flex-col items-center"
            >
              {/* Logo placeholder */}
              <div className="w-20 h-20 lg:w-24 lg:h-24 rounded-full bg-cream/10 flex items-center justify-center border border-cream/20 group-hover:border-amber/40 group-hover:bg-amber/5 transition-all duration-300">
                <span className="font-cinzel text-cream/60 text-lg lg:text-xl group-hover:text-amber transition-colors">
                  {partner.abbr}
                </span>
              </div>

              {/* Name */}
              <span className="mt-3 font-inter text-cream/50 text-xs text-center max-w-[120px] group-hover:text-cream/70 transition-colors">
                {partner.name}
              </span>
            </div>
          ))}
        </div>

        {/* Supporting text */}
        <p className="mt-12 text-center font-inter text-cream/50 text-sm max-w-2xl mx-auto">
          Together with our partners, we work to protect wildlife, empower
          communities, and create a sustainable future for Laikipia.
        </p>
      </div>
    </section>
  );
};

export default PartnersSection;
