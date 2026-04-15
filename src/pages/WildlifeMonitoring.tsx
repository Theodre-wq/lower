import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Shield, Eye, Camera, Footprints } from 'lucide-react';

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

const WildlifeMonitoring = () => {
  const introRef = useFadeIn();
  const speciesRef = useFadeIn();
  const protectionRef = useFadeIn();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const protectionActivities = [
    {
      icon: Shield,
      title: 'Anti-Poaching Patrols',
      description: 'Our team of 28 rangers conducts daily patrols across the conservancy to deter poaching and protect wildlife.',
    },
    {
      icon: Eye,
      title: 'Wildlife Monitoring',
      description: 'Regular surveys track wildlife populations, movements, and behavior to inform conservation strategies.',
    },
    {
      icon: Camera,
      title: 'Camera Traps',
      description: 'Strategically placed cameras capture valuable data on elusive species and their habitats.',
    },
    {
      icon: Footprints,
      title: 'Human-Wildlife Coexistence',
      description: 'We work with communities to develop solutions that reduce conflict between people and wildlife.',
    },
  ];

  const species = [
    { name: "Grevy's Zebra", status: 'Endangered', image: '/wildlife_zebra.jpg' },
    { name: 'Reticulated Giraffe', status: 'Vulnerable', image: '/wildlife_giraffe.jpg' },
    { name: 'African Elephant', status: 'Endangered', image: '/hero_elephant.jpg' },
    { name: 'Cheetah', status: 'Vulnerable', image: '/wildlife_cheetah.jpg' },
    { name: 'African Wild Dog', status: 'Endangered', image: '/wildlife_wilddog.jpg' },
    { name: 'Lion', status: 'Vulnerable', image: '/wildlife_lion.jpg' },
  ];

  return (
    <div className="relative pt-20">
      {/* Hero Section */}
      <section className="relative h-[50vh] min-h-[350px] overflow-hidden">
        <div className="absolute inset-0 w-full h-full">
          <img
            src="/wildlife_lion.jpg"
            alt="Lion in the wild"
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
            Wildlife Monitoring & Protection
          </h1>
        </div>
      </section>

      {/* Introduction */}
      <section className="relative py-20 lg:py-28 bg-forest" ref={introRef as React.RefObject<HTMLElement>}>
        <div className="w-full px-6 lg:px-12 xl:px-20">
          <div className="max-w-4xl mx-auto">
            <p className="font-inter text-cream/70 text-lg leading-relaxed text-center">
              Our wildlife monitoring and protection program is dedicated to safeguarding 
              the diverse species that call Naibunga Upper home. Through anti-poaching patrols, 
              population surveys, and community engagement, we're ensuring a future where 
              wildlife thrives.
            </p>
          </div>
        </div>
      </section>

      {/* Protection Activities */}
      <section className="relative py-20 lg:py-28 bg-forest" ref={protectionRef as React.RefObject<HTMLElement>}>
        <div className="w-full px-6 lg:px-12 xl:px-20">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="font-mono text-xs text-amber uppercase tracking-[0.2em]">
              Our Approach
            </span>
            <h2 className="mt-4 font-cinzel text-cream text-[clamp(24px,3vw,40px)] leading-tight">
              Protection Activities
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {protectionActivities.map((activity) => (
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

      {/* Species Gallery */}
      <section className="relative py-20 lg:py-28 bg-forest" ref={speciesRef as React.RefObject<HTMLElement>}>
        <div className="w-full px-6 lg:px-12 xl:px-20">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="font-mono text-xs text-amber uppercase tracking-[0.2em]">
              Wildlife
            </span>
            <h2 className="mt-4 font-cinzel text-cream text-[clamp(24px,3vw,40px)] leading-tight">
              Species We Protect
            </h2>
            <p className="mt-4 font-inter text-cream/60 text-base">
              Our conservancy provides critical habitat for a diverse array of wildlife, 
              including several endangered and vulnerable species.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {species.map((animal) => (
              <div
                key={animal.name}
                className="group relative rounded-xl overflow-hidden shadow-card"
              >
                <img
                  src={animal.image}
                  alt={animal.name}
                  className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest/80 via-forest/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="font-cinzel text-cream text-lg">
                    {animal.name}
                  </h3>
                  <span className={`inline-block mt-2 px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wide ${
                    animal.status === 'Endangered'
                      ? 'bg-red-500/20 text-red-300'
                      : 'bg-amber/20 text-amber'
                  }`}>
                    {animal.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ranger Team */}
      <section className="relative py-20 lg:py-28 bg-sand">
        <div className="w-full px-6 lg:px-12 xl:px-20">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center max-w-6xl mx-auto">
            <div>
              <span className="font-mono text-xs text-[#2A2218]/60 uppercase tracking-[0.2em]">
                Our Team
              </span>
              <h2 className="mt-4 font-cinzel text-[#2A2218] text-[clamp(24px,3vw,40px)] leading-tight">
                Meet Our Rangers
              </h2>
              <div className="mt-8 space-y-5">
                <p className="font-inter text-[#2A2218]/70 text-base leading-relaxed">
                  Our team of 28 community-employed rangers is the backbone of our wildlife 
                  protection efforts. Drawn from the local communities of Morupusi, Ilpolei, 
                  and Munishoi, these dedicated men and women patrol the conservancy daily, 
                  often walking 15-20 kilometers per day.
                </p>
                <p className="font-inter text-[#2A2218]/70 text-base leading-relaxed">
                  Rangers are trained in wildlife tracking, first aid, and conflict resolution. 
                  They work closely with Kenya Wildlife Service and neighboring conservancies 
                  to coordinate protection efforts across the landscape.
                </p>
                <p className="font-inter text-[#2A2218]/70 text-base leading-relaxed">
                  Their presence not only protects wildlife but also serves as a deterrent 
                  to poaching and helps build positive relationships between the conservancy 
                  and local communities.
                </p>
              </div>
            </div>

            <div className="relative">
              <div className="rounded-xl overflow-hidden shadow-card">
                <img
                  src="/ranger_patrol.jpg"
                  alt="Conservancy ranger"
                  className="w-full h-[450px] lg:h-[550px] object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default WildlifeMonitoring;
