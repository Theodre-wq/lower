import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Users, Briefcase, GraduationCap, Heart } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const useFadeIn = () => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    gsap.fromTo(
      element,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: element,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach(st => {
        if (st.trigger === element) st.kill();
      });
    };
  }, []);

  return ref;
};

const CommunityLivelihoods = () => {
  const introRef = useFadeIn();
  const programsRef = useFadeIn();
  const impactRef = useFadeIn();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const programs = [
    {
      icon: Briefcase,
      title: 'Employment',
      description: 'The conservancy provides direct employment to community members as rangers, lodge staff, and administrative personnel.',
    },
    {
      icon: GraduationCap,
      title: 'Education Support',
      description: 'Bursaries and school fee support help children from conservancy families access quality education.',
    },
    {
      icon: Heart,
      title: 'Healthcare',
      description: 'Regular medical camps and health insurance support improve access to healthcare for community members.',
    },
    {
      icon: Users,
      title: 'Capacity Building',
      description: 'Training programs build skills in conservation, hospitality, and business management.',
    },
  ];

  return (
    <div className="relative pt-20">
      {/* Hero Section */}
      <section className="relative h-[50vh] min-h-[350px] overflow-hidden">
        <div className="absolute inset-0 w-full h-full">
          <img
            src="/community_manyatta.jpg"
            alt="Community gathering"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-forest/50" />
          <div className="vignette" />
        </div>

        <div className="relative z-10 flex flex-col items-center justify-center h-full px-6 text-center">
          <span className="font-mono text-xs text-amber uppercase tracking-[0.2em]">
            What We Do
          </span>
          <h1 className="mt-4 font-cinzel text-cream text-[clamp(28px,4vw,56px)] leading-tight text-shadow-lg">
            Community Livelihoods Enhancement
          </h1>
        </div>
      </section>

      {/* Introduction */}
      <section className="relative py-20 lg:py-28 bg-forest" ref={introRef as React.RefObject<HTMLElement>}>
        <div className="w-full px-6 lg:px-12 xl:px-20">
          <div className="max-w-4xl mx-auto">
            <p className="font-inter text-cream/70 text-lg leading-relaxed text-center">
              We believe that conservation can only succeed when communities benefit directly 
              from protecting their natural heritage. Our livelihoods enhancement programs 
              create economic opportunities while strengthening the bond between people and 
              the land they call home.
            </p>
          </div>
        </div>
      </section>

      {/* Programs */}
      <section className="relative py-20 lg:py-28 bg-forest" ref={programsRef as React.RefObject<HTMLElement>}>
        <div className="w-full px-6 lg:px-12 xl:px-20">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="font-mono text-xs text-amber uppercase tracking-[0.2em]">
              Our Programs
            </span>
            <h2 className="mt-4 font-cinzel text-cream text-[clamp(24px,3vw,40px)] leading-tight">
              Building Sustainable Livelihoods
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {programs.map((program) => (
              <div
                key={program.title}
                className="bg-cream/5 backdrop-blur-sm rounded-xl p-8 border border-cream/10"
              >
                <div className="w-14 h-14 rounded-full bg-amber/10 flex items-center justify-center mb-6">
                  <program.icon className="w-7 h-7 text-amber" strokeWidth={1.5} />
                </div>
                <h3 className="font-cinzel text-cream text-xl mb-4">
                  {program.title}
                </h3>
                <p className="font-inter text-cream/60 text-sm leading-relaxed">
                  {program.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact */}
      <section className="relative py-20 lg:py-28 bg-sand" ref={impactRef as React.RefObject<HTMLElement>}>
        <div className="w-full px-6 lg:px-12 xl:px-20">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center max-w-6xl mx-auto">
            <div>
              <span className="font-mono text-xs text-[#2A2218]/60 uppercase tracking-[0.2em]">
                Impact
              </span>
              <h2 className="mt-4 font-cinzel text-[#2A2218] text-[clamp(24px,3vw,40px)] leading-tight">
                Transforming Lives Through Conservation
              </h2>
              <div className="mt-8 space-y-5">
                <p className="font-inter text-[#2A2218]/70 text-base leading-relaxed">
                  Since our establishment, the conservancy has created over 50 direct jobs 
                  for community members, with many more benefiting indirectly through 
                  eco-tourism and related services. Rangers, lodge staff, and administrative 
                  personnel all come from the surrounding communities.
                </p>
                <p className="font-inter text-[#2A2218]/70 text-base leading-relaxed">
                  Our education support program has enabled hundreds of children to attend 
                  school, with several graduates now pursuing higher education. We believe 
                  that investing in education is investing in the future of conservation.
                </p>
                <p className="font-inter text-[#2A2218]/70 text-base leading-relaxed">
                  Regular medical camps have provided healthcare to thousands of community 
                  members, addressing needs that would otherwise go unmet. Health insurance 
                  support for conservancy employees and their families provides additional 
                  security.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-[#2A2218]/5 rounded-xl p-6 text-center">
                <div className="font-cinzel text-amber text-4xl">50+</div>
                <div className="mt-2 font-inter text-[#2A2218]/60 text-sm">
                  Direct jobs created
                </div>
              </div>
              <div className="bg-[#2A2218]/5 rounded-xl p-6 text-center">
                <div className="font-cinzel text-amber text-4xl">200+</div>
                <div className="mt-2 font-inter text-[#2A2218]/60 text-sm">
                  Students supported
                </div>
              </div>
              <div className="bg-[#2A2218]/5 rounded-xl p-6 text-center">
                <div className="font-cinzel text-amber text-4xl">5000+</div>
                <div className="mt-2 font-inter text-[#2A2218]/60 text-sm">
                  People served by medical camps
                </div>
              </div>
              <div className="bg-[#2A2218]/5 rounded-xl p-6 text-center">
                <div className="font-cinzel text-amber text-4xl">3</div>
                <div className="mt-2 font-inter text-[#2A2218]/60 text-sm">
                  Communities benefiting
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="relative py-20 lg:py-28 bg-forest">
        <div className="w-full px-6 lg:px-12 xl:px-20">
          <div className="max-w-3xl mx-auto text-center">
            <blockquote className="font-cinzel text-cream text-2xl lg:text-3xl leading-relaxed italic">
              "Conservation is not just about protecting wildlife—it's about creating 
              a better life for our people. When communities thrive, conservation succeeds."
            </blockquote>
            <cite className="mt-6 block font-inter text-cream/60 text-sm not-italic">
              — Community Member, Morupusi
            </cite>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CommunityLivelihoods;
