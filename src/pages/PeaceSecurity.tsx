import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Shield, Handshake, AlertTriangle, Scale } from 'lucide-react';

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

const PeaceSecurity = () => {
  const introRef = useFadeIn();
  const activitiesRef = useFadeIn();
  const impactRef = useFadeIn();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const activities = [
    {
      icon: Shield,
      title: 'Security Patrols',
      description: 'Rangers conduct regular patrols to deter criminal activity and ensure the safety of both people and wildlife.',
    },
    {
      icon: Handshake,
      title: 'Conflict Resolution',
      description: 'We facilitate dialogue between communities to resolve disputes over resources and grazing land.',
    },
    {
      icon: AlertTriangle,
      title: 'Early Warning Systems',
      description: 'Communication networks alert communities to potential threats, from livestock theft to wildlife conflicts.',
    },
    {
      icon: Scale,
      title: 'Legal Support',
      description: 'We work with authorities to ensure that crimes against wildlife and people are properly investigated and prosecuted.',
    },
  ];

  return (
    <div className="relative pt-20">
      {/* Hero Section */}
      <section className="relative h-[50vh] min-h-[350px] overflow-hidden">
        <div className="absolute inset-0 w-full h-full">
          <img
            src="/ranger_patrol.jpg"
            alt="Security patrol"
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
            Peace & Security Enhancement
          </h1>
        </div>
      </section>

      {/* Introduction */}
      <section className="relative py-20 lg:py-28 bg-forest" ref={introRef as React.RefObject<HTMLElement>}>
        <div className="w-full px-6 lg:px-12 xl:px-20">
          <div className="max-w-4xl mx-auto">
            <p className="font-inter text-cream/70 text-lg leading-relaxed text-center">
              Security and peace are foundational to successful conservation. Our peace and 
              security enhancement program works to reduce conflict, build trust between 
              communities, and create an environment where both people and wildlife can thrive.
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
              Security Activities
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
                Building Peace, Ensuring Security
              </h2>
              <div className="mt-8 space-y-5">
                <p className="font-inter text-[#2A2218]/70 text-base leading-relaxed">
                  Since implementing our peace and security program, we've seen a significant 
                  reduction in livestock theft and human-wildlife conflicts. Communities that 
                  once disputed grazing land now work together to manage shared resources.
                </p>
                <p className="font-inter text-[#2A2218]/70 text-base leading-relaxed">
                  Our early warning system, built on trusted communication channels between 
                  rangers and community members, has enabled rapid response to threats and 
                  helped prevent escalation of conflicts.
                </p>
                <p className="font-inter text-[#2A2218]/70 text-base leading-relaxed">
                  Regular peace meetings bring together elders from all three community lands 
                  to discuss issues, share concerns, and build the relationships that underpin 
                  lasting peace.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-[#2A2218]/5 rounded-xl p-6 text-center">
                <div className="font-cinzel text-amber text-4xl">60%</div>
                <div className="mt-2 font-inter text-[#2A2218]/60 text-sm">
                  Reduction in livestock theft
                </div>
              </div>
              <div className="bg-[#2A2218]/5 rounded-xl p-6 text-center">
                <div className="font-cinzel text-amber text-4xl">45%</div>
                <div className="mt-2 font-inter text-[#2A2218]/60 text-sm">
                  Fewer human-wildlife conflicts
                </div>
              </div>
              <div className="bg-[#2A2218]/5 rounded-xl p-6 text-center">
                <div className="font-cinzel text-amber text-4xl">12</div>
                <div className="mt-2 font-inter text-[#2A2218]/60 text-sm">
                  Peace meetings per year
                </div>
              </div>
              <div className="bg-[#2A2218]/5 rounded-xl p-6 text-center">
                <div className="font-cinzel text-amber text-4xl">3</div>
                <div className="mt-2 font-inter text-[#2A2218]/60 text-sm">
                  Communities in dialogue
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Partnership */}
      <section className="relative py-20 lg:py-28 bg-forest">
        <div className="w-full px-6 lg:px-12 xl:px-20">
          <div className="max-w-4xl mx-auto text-center">
            <span className="font-mono text-xs text-amber uppercase tracking-[0.2em]">
              Partnership
            </span>
            <h2 className="mt-4 font-cinzel text-cream text-[clamp(24px,3vw,40px)] leading-tight">
              Working Together for Safety
            </h2>
            <p className="mt-6 font-inter text-cream/70 text-base leading-relaxed">
              Our security efforts are strengthened by partnerships with Kenya Wildlife Service, 
              local police, and neighboring conservancies. Together, we form a network of protection 
              that extends far beyond our boundaries.
            </p>
            <p className="mt-4 font-inter text-cream/70 text-base leading-relaxed">
              We also work closely with community leaders and elders, recognizing that lasting 
              peace must be built from within communities themselves.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PeaceSecurity;
