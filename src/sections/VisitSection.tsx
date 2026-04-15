import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, Calendar, Car, Backpack } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface VisitSectionProps {
  className?: string;
}

const visitInfo = [
  {
    icon: MapPin,
    title: 'Location',
    content: 'Laikipia County, Kenya',
  },
  {
    icon: Calendar,
    title: 'Best Time',
    content: 'June–October & January–March',
  },
  {
    icon: Car,
    title: 'Getting Here',
    content: '4WD from Nanyuki or charter airstrip nearby',
  },
  {
    icon: Backpack,
    title: 'What to Bring',
    content: 'Layers, binoculars, reusable water bottle',
  },
];

const VisitSection = ({ className = '' }: VisitSectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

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

      // Card animation
      gsap.fromTo(
        cardRef.current,
        { x: '8vw', opacity: 0, scale: 0.98 },
        {
          x: 0,
          opacity: 1,
          scale: 1,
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
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="visit"
      className={`relative min-h-screen bg-forest py-20 lg:py-32 ${className}`}
    >
      <div className="relative z-10 w-full px-6 lg:px-12 xl:px-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center max-w-6xl mx-auto">
          {/* Left column - Headline */}
          <div>
            <h2
              ref={headlineRef}
              className="font-cinzel text-cream text-[clamp(32px,4vw,56px)] leading-tight"
            >
              PLAN YOUR VISIT
            </h2>

            <p className="mt-6 font-inter text-cream/70 text-base lg:text-lg leading-relaxed max-w-md">
              Experience the magic of Naibunga Upper. From luxury eco-lodges to
              authentic cultural encounters, your journey supports community
              conservation.
            </p>

            <div className="mt-8 space-y-4">
              <p className="font-inter text-cream/60 text-sm">
                <span className="text-amber">Ol Lentile Lodge</span> — Luxury villas
                with panoramic views
              </p>
              <p className="font-inter text-cream/60 text-sm">
                <span className="text-amber">Koija Star Beds</span> — Sleep under the
                stars
              </p>
              <p className="font-inter text-cream/60 text-sm">
                <span className="text-amber">Twala Cultural Manyatta</span> — Authentic
                Maasai experience
              </p>
            </div>
          </div>

          {/* Right column - Info card */}
          <div
            ref={cardRef}
            className="bg-cream/5 backdrop-blur-sm rounded-xl p-8 border border-cream/10"
          >
            <div className="space-y-6">
              {visitInfo.map((item) => (
                <div key={item.title} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-amber/10 flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-5 h-5 text-amber" strokeWidth={1.5} />
                  </div>
                  <div>
                    <h4 className="font-cinzel text-cream text-sm uppercase tracking-wide">
                      {item.title}
                    </h4>
                    <p className="mt-1 font-inter text-cream/70 text-sm">
                      {item.content}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <button
              className="mt-8 w-full btn-primary"
              onClick={() => {
                const section = document.querySelector('#contact');
                if (section) section.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Request a booking
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VisitSection;
