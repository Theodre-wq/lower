import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, Users, Calendar, Target } from 'lucide-react';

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

const AboutUs = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const storyRef = useFadeIn();
  const governanceRef = useFadeIn();
  const visionRef = useFadeIn();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const highlights = [
    {
      icon: MapPin,
      title: 'Location',
      description: 'Laikipia County, Kenya',
    },
    {
      icon: Users,
      title: 'Communities',
      description: 'Morupusi, Ilpolei & Munishoi',
    },
    {
      icon: Calendar,
      title: 'Established',
      description: '2004',
    },
    {
      icon: Target,
      title: 'Mission',
      description: 'Community-led Conservation',
    },
  ];

  return (
    <div className="relative pt-20">
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[400px] overflow-hidden">
        <div
          ref={heroRef}
          className="absolute inset-0 w-full h-full"
        >
          <img
            src="/landscape_acacia.jpg"
            alt="African landscape"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-forest/50" />
          <div className="vignette" />
        </div>

        <div className="relative z-10 flex flex-col items-center justify-center h-full px-6 text-center">
          <span className="font-mono text-xs text-amber uppercase tracking-[0.2em]">
            About Us
          </span>
          <h1 className="mt-4 font-cinzel text-cream text-[clamp(32px,5vw,64px)] leading-tight text-shadow-lg">
            Our Story
          </h1>
          <p className="mt-4 font-inter text-cream/70 text-lg max-w-2xl">
            A community-owned conservancy protecting wildlife and empowering people 
            in Laikipia, Kenya.
          </p>
        </div>
      </section>

      {/* Highlights */}
      <section className="relative py-12 bg-forest border-b border-cream/10">
        <div className="w-full px-6 lg:px-12 xl:px-20">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {highlights.map((item) => (
              <div key={item.title} className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-amber/10 flex items-center justify-center flex-shrink-0">
                  <item.icon className="w-5 h-5 text-amber" strokeWidth={1.5} />
                </div>
                <div>
                  <div className="font-mono text-xs text-cream/50 uppercase tracking-wide">
                    {item.title}
                  </div>
                  <div className="font-inter text-cream text-sm">
                    {item.description}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="relative py-20 lg:py-32 bg-forest" ref={storyRef as React.RefObject<HTMLElement>}>
        <div className="w-full px-6 lg:px-12 xl:px-20">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center max-w-6xl mx-auto">
            <div>
              <h2 className="font-cinzel text-cream text-[clamp(24px,3vw,40px)] leading-tight">
                Who We Are
              </h2>
              <div className="mt-8 space-y-5">
                <p className="font-inter text-cream/70 text-base leading-relaxed">
                  Naibunga Upper Community Conservancy is a community-owned and managed 
                  conservation area located in Laikipia County, Kenya. Bordering Shulmai 
                  conservancy to the East, Isiolo to the North, Naibunga central conservancy 
                  to the west, and Maiyant conservancy to the south, we occupy a vital 
                  position in the region's conservation landscape.
                </p>
                <p className="font-inter text-cream/70 text-base leading-relaxed">
                  Spanning over 16,780 acres, the conservancy brings together three community 
                  lands—Morupusi, Ilpolei, and Munishoi—with a shared vision of protecting 
                  wildlife, environment and enhancing community well-being.
                </p>
                <p className="font-inter text-cream/70 text-base leading-relaxed">
                  At Naibunga Upper, we believe that conservation thrives when communities 
                  are at its heart. By working hand in hand with the people of Morupusi, 
                  Ilpolei, and Munishoi, we aim to create a harmonious balance between 
                  rangeland restoration, wildlife conservation, and sustainable livelihoods.
                </p>
              </div>
            </div>

            <div className="relative">
              <div className="rounded-xl overflow-hidden shadow-card">
                <img
                  src="/community_manyatta.jpg"
                  alt="Community gathering"
                  className="w-full h-[400px] lg:h-[500px] object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Governance Section */}
      <section className="relative py-20 lg:py-32 bg-forest" ref={governanceRef as React.RefObject<HTMLElement>}>
        <div className="w-full px-6 lg:px-12 xl:px-20">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center max-w-6xl mx-auto">
            <div className="order-2 lg:order-1">
              <div className="rounded-xl overflow-hidden shadow-card">
                <img
                  src="/ranger_patrol.jpg"
                  alt="Conservancy governance"
                  className="w-full h-[400px] lg:h-[500px] object-cover"
                />
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <h2 className="font-cinzel text-cream text-[clamp(24px,3vw,40px)] leading-tight">
                Our Governance
              </h2>
              <div className="mt-8 space-y-5">
                <p className="font-inter text-cream/70 text-base leading-relaxed">
                  The conservancy is governed by a Board of Trustees elected from the 
                  community, ensuring that decision-making remains in the hands of those 
                  who call this land home. Day-to-day operations are managed by a dedicated 
                  team of professionals working alongside community rangers.
                </p>
                <p className="font-inter text-cream/70 text-base leading-relaxed">
                  Our governance structure ensures transparency, accountability, and 
                  community participation at every level. Regular community meetings 
                  provide a platform for dialogue, ensuring that conservation initiatives 
                  align with community needs and aspirations.
                </p>
                <p className="font-inter text-cream/70 text-base leading-relaxed">
                  We work closely with partners including the Northern Rangelands Trust (NRT), 
                  Kenya Wildlife Service (KWS), and Laikipia County Government to achieve 
                  our conservation goals.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="relative py-20 lg:py-32 bg-sand" ref={visionRef as React.RefObject<HTMLElement>}>
        <div className="w-full px-6 lg:px-12 xl:px-20">
          <div className="max-w-4xl mx-auto text-center">
            <span className="font-mono text-xs text-[#2A2218]/60 uppercase tracking-[0.2em]">
              Our Vision
            </span>
            <h2 className="mt-4 font-cinzel text-[#2A2218] text-[clamp(24px,3vw,40px)] leading-tight">
              A Future Where People and Wildlife Thrive Together
            </h2>
            <div className="mt-8 space-y-5 text-left">
              <p className="font-inter text-[#2A2218]/70 text-base leading-relaxed">
                Our efforts go beyond safeguarding nature. From engaging youth in conservation 
                education to creating jobs through eco-tourism and natural resource management, 
                we are committed to transforming lives while protecting the land we all depend on.
              </p>
              <p className="font-inter text-[#2A2218]/70 text-base leading-relaxed">
                Community members are actively involved in every aspect—be it wildlife protection, 
                habitat restoration, conflict resolution, or benefit sharing—ensuring that 
                conservation is deeply rooted in local ownership and cultural values.
              </p>
              <p className="font-inter text-[#2A2218]/70 text-base leading-relaxed">
                Together, we are shaping a future where healthy ecosystems and empowered communities 
                thrive side by side, and where the protection of our environment directly translates 
                to better lives for our people and resilience for generations to come.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;
