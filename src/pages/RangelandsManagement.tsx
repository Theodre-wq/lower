import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TreePine, Droplets, Flame, Sprout } from 'lucide-react';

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

const RangelandsManagement = () => {
  const introRef = useFadeIn();
  const activitiesRef = useFadeIn();
  const impactRef = useFadeIn();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const activities = [
    {
      icon: TreePine,
      title: 'Planned Grazing',
      description: 'We implement rotational grazing systems that allow grasslands to recover while meeting the needs of pastoralist communities. This reduces overgrazing and promotes biodiversity.',
    },
    {
      icon: Droplets,
      title: 'Water Resource Management',
      description: 'Strategic water point development and maintenance ensures both wildlife and livestock have access to clean water throughout the year.',
    },
    {
      icon: Flame,
      title: 'Controlled Burning',
      description: 'Planned burns help control invasive species, reduce fuel loads, and stimulate new grass growth for both wildlife and livestock.',
    },
    {
      icon: Sprout,
      title: 'Reforestation',
      description: 'Native tree planting initiatives restore degraded areas, provide wildlife habitat, and combat climate change through carbon sequestration.',
    },
  ];

  return (
    <div className="relative pt-20">
      {/* Hero Section */}
      <section className="relative h-[50vh] min-h-[350px] overflow-hidden">
        <div className="absolute inset-0 w-full h-full">
          <img
            src="/landscape_acacia.jpg"
            alt="Rangelands landscape"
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
            Rangelands Management
          </h1>
        </div>
      </section>

      {/* Introduction */}
      <section className="relative py-20 lg:py-28 bg-forest" ref={introRef as React.RefObject<HTMLElement>}>
        <div className="w-full px-6 lg:px-12 xl:px-20">
          <div className="max-w-4xl mx-auto">
            <p className="font-inter text-cream/70 text-lg leading-relaxed text-center">
              Our rangelands management program focuses on restoring and maintaining healthy 
              grasslands that support both wildlife and pastoralist livelihoods. Through 
              science-based approaches and traditional knowledge, we're creating resilient 
              landscapes for future generations.
            </p>
          </div>
        </div>
      </section>

      {/* Activities */}
      <section className="relative py-20 lg:py-28 bg-forest" ref={activitiesRef as React.RefObject<HTMLElement>}>
        <div className="w-full px-6 lg:px-12 xl:px-20">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="font-mono text-xs text-amber uppercase tracking-[0.2em]">
              Our Approach
            </span>
            <h2 className="mt-4 font-cinzel text-cream text-[clamp(24px,3vw,40px)] leading-tight">
              Key Activities
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {activities.map((activity) => (
              <div
                key={activity.title}
                className="bg-cream/5 backdrop-blur-sm rounded-xl p-8 border border-cream/10"
              >
                <div className="w-14 h-14 rounded-full bg-amber/10 flex items-center justify-center mb-6">
                  <activity.icon className="w-7 h-7 text-amber" strokeWidth={1.5} />
                </div>
                <h3 className="font-cinzel text-cream text-xl mb-4">
                  {activity.title}
                </h3>
                <p className="font-inter text-cream/60 text-sm leading-relaxed">
                  {activity.description}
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
                Restoring Our Grasslands
              </h2>
              <div className="mt-8 space-y-5">
                <p className="font-inter text-[#2A2218]/70 text-base leading-relaxed">
                  Through our rangelands management efforts, we've seen significant improvement 
                  in grass cover and biodiversity across the conservancy. Native grass species 
                  are returning, providing better forage for both wildlife and livestock.
                </p>
                <p className="font-inter text-[#2A2218]/70 text-base leading-relaxed">
                  Community members are actively involved in monitoring and management decisions, 
                  ensuring that traditional knowledge informs modern conservation practices. 
                  This collaborative approach has reduced conflicts over grazing resources and 
                  strengthened community cohesion.
                </p>
                <p className="font-inter text-[#2A2218]/70 text-base leading-relaxed">
                  Our success has made us a model for other conservancies in the region, and 
                  we regularly share our experiences with neighboring communities.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-[#2A2218]/5 rounded-xl p-6 text-center">
                <div className="font-cinzel text-amber text-4xl">40%</div>
                <div className="mt-2 font-inter text-[#2A2218]/60 text-sm">
                  Increase in grass cover
                </div>
              </div>
              <div className="bg-[#2A2218]/5 rounded-xl p-6 text-center">
                <div className="font-cinzel text-amber text-4xl">15+</div>
                <div className="mt-2 font-inter text-[#2A2218]/60 text-sm">
                  Water points maintained
                </div>
              </div>
              <div className="bg-[#2A2218]/5 rounded-xl p-6 text-center">
                <div className="font-cinzel text-amber text-4xl">5000+</div>
                <div className="mt-2 font-inter text-[#2A2218]/60 text-sm">
                  Trees planted
                </div>
              </div>
              <div className="bg-[#2A2218]/5 rounded-xl p-6 text-center">
                <div className="font-cinzel text-amber text-4xl">3</div>
                <div className="mt-2 font-inter text-[#2A2218]/60 text-sm">
                  Community lands involved
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default RangelandsManagement;
