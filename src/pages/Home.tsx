import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, MapPin, Users, TreePine, Shield } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

// Simple fade-in animation hook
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

const Home = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const heroContentRef = useRef<HTMLDivElement>(null);

  // Hero entrance animation (only on load, not scroll)
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        heroRef.current,
        { scale: 1.05 },
        { scale: 1, duration: 2, ease: 'power2.out' }
      );

      gsap.fromTo(
        heroContentRef.current?.querySelectorAll('.hero-animate') || [],
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.15, delay: 0.3, ease: 'power2.out' }
      );
    });

    return () => ctx.revert();
  }, []);

  const missionRef = useFadeIn();
  const wildlifeRef = useFadeIn();
  const communityRef = useFadeIn();
  const programsRef = useFadeIn();
  const impactRef = useFadeIn();
  const ctaRef = useFadeIn();

  const programs = [
    {
      icon: TreePine,
      title: 'Rangelands Management',
      description: 'Restoring grasslands through planned grazing and monitoring.',
      path: '/rangelands-management',
    },
    {
      icon: Shield,
      title: 'Wildlife Protection',
      description: 'Anti-poaching patrols and habitat conservation.',
      path: '/wildlife-monitoring-protection',
    },
    {
      icon: Users,
      title: 'Community Livelihoods',
      description: 'Creating sustainable income through eco-tourism.',
      path: '/community-livelihoods-enhancement',
    },
    {
      icon: MapPin,
      title: 'Peace & Security',
      description: 'Conflict resolution and community safety initiatives.',
      path: '/peace-security-enhancement',
    },
  ];

  const stats = [
    { value: '16,780', label: 'Acres Protected' },
    { value: '3', label: 'Community Lands' },
    { value: '28+', label: 'Rangers' },
    { value: '20+', label: 'Wildlife Species' },
  ];

  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative h-screen min-h-[600px] overflow-hidden">
        <div
          ref={heroRef}
          className="absolute inset-0 w-full h-full"
          style={{ willChange: 'transform' }}
        >
          <img
            src="/hero_elephant.jpg"
            alt="Moonlit elephant in the African bush"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-forest/40 via-forest/20 to-forest/60" />
          <div className="vignette" />
        </div>

        <div
          ref={heroContentRef}
          className="relative z-10 flex flex-col items-center justify-center h-full px-6 text-center"
        >
          <h1 className="hero-animate font-cinzel text-cream text-[clamp(36px,7vw,90px)] leading-[1.05] text-shadow-lg">
            NAIBUNGA UPPER
          </h1>
          <h2 className="hero-animate font-cinzel text-cream text-[clamp(24px,4vw,48px)] leading-tight mt-2 text-shadow-lg">
            CONSERVANCY
          </h2>

          <p className="hero-animate mt-8 font-inter text-cream/80 text-lg md:text-xl max-w-xl">
            Community-owned conservation in Laikipia, Kenya. Protecting wildlife, 
            restoring rangelands, empowering communities.
          </p>

          <div className="hero-animate mt-10 flex flex-col sm:flex-row gap-4">
            <Link to="/about-us" className="btn-primary">
              Discover Our Story
            </Link>
            <Link to="/eco-tourism" className="btn-outline">
              Plan Your Visit
            </Link>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="relative py-20 lg:py-32 bg-forest" ref={missionRef as React.RefObject<HTMLElement>}>
        <div className="w-full px-6 lg:px-12 xl:px-20">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center max-w-6xl mx-auto">
            <div>
              <span className="font-mono text-xs text-amber uppercase tracking-[0.2em]">
                Our Mission
              </span>
              <h2 className="mt-4 font-cinzel text-cream text-[clamp(28px,3.5vw,48px)] leading-tight">
                Where Community Meets Conservation
              </h2>
              <div className="mt-8 space-y-5">
                <p className="font-inter text-cream/70 text-base leading-relaxed">
                  Naibunga Upper Community Conservancy is a community-owned and managed 
                  conservation area located in Laikipia County, Kenya. Spanning over 16,780 
                  acres, we bring together three community lands—Morupusi, Ilpolei, and 
                  Munishoi—with a shared vision.
                </p>
                <p className="font-inter text-cream/70 text-base leading-relaxed">
                  We believe that conservation thrives when communities are at its heart. 
                  By working hand in hand with local people, we create a harmonious balance 
                  between rangeland restoration, wildlife conservation, and sustainable livelihoods.
                </p>
              </div>
              <Link
                to="/about-us"
                className="mt-8 inline-flex items-center gap-2 font-mono text-sm text-amber uppercase tracking-[0.15em] hover:gap-4 transition-all"
              >
                Learn More
                <ArrowRight size={16} />
              </Link>
            </div>

            <div className="relative">
              <div className="rounded-xl overflow-hidden shadow-card">
                <img
                  src="/ranger_patrol.jpg"
                  alt="Conservancy ranger on patrol"
                  className="w-full h-[400px] lg:h-[500px] object-cover"
                />
              </div>
              <span className="block mt-4 font-mono text-xs text-muted-sand uppercase tracking-[0.15em]">
                Ranger patrol, Naibunga Upper
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section className="relative py-20 lg:py-32 bg-forest" ref={programsRef as React.RefObject<HTMLElement>}>
        <div className="w-full px-6 lg:px-12 xl:px-20">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="font-mono text-xs text-amber uppercase tracking-[0.2em]">
              What We Do
            </span>
            <h2 className="mt-4 font-cinzel text-cream text-[clamp(28px,3.5vw,48px)] leading-tight">
              Our Programs
            </h2>
            <p className="mt-4 font-inter text-cream/60 text-base">
              From rangeland restoration to wildlife protection, our programs are 
              designed to create lasting impact for both nature and community.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {programs.map((program) => (
              <Link
                key={program.title}
                to={program.path}
                className="group relative bg-cream/5 backdrop-blur-sm rounded-xl p-6 border border-cream/10 hover:border-amber/30 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-12 h-12 rounded-full bg-amber/10 flex items-center justify-center mb-4 group-hover:bg-amber/20 transition-colors">
                  <program.icon className="w-6 h-6 text-amber" strokeWidth={1.5} />
                </div>
                <h3 className="font-cinzel text-cream text-lg mb-2">
                  {program.title}
                </h3>
                <p className="font-inter text-cream/60 text-sm leading-relaxed">
                  {program.description}
                </p>
                <div className="mt-4 flex items-center gap-1 font-mono text-xs text-amber uppercase tracking-wide opacity-0 group-hover:opacity-100 transition-opacity">
                  Learn more
                  <ArrowRight size={12} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Wildlife Section */}
      <section className="relative py-20 lg:py-32 bg-forest" ref={wildlifeRef as React.RefObject<HTMLElement>}>
        <div className="w-full px-6 lg:px-12 xl:px-20">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center max-w-6xl mx-auto">
            <div className="order-2 lg:order-1">
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-xl overflow-hidden shadow-card">
                  <img
                    src="/wildlife_zebra.jpg"
                    alt="Grevy's Zebra"
                    className="w-full h-48 lg:h-64 object-cover"
                  />
                </div>
                <div className="rounded-xl overflow-hidden shadow-card mt-8">
                  <img
                    src="/wildlife_giraffe.jpg"
                    alt="Reticulated Giraffe"
                    className="w-full h-48 lg:h-64 object-cover"
                  />
                </div>
                <div className="rounded-xl overflow-hidden shadow-card">
                  <img
                    src="/wildlife_lion.jpg"
                    alt="Lion"
                    className="w-full h-48 lg:h-64 object-cover"
                  />
                </div>
                <div className="rounded-xl overflow-hidden shadow-card mt-8">
                  <img
                    src="/wildlife_cheetah.jpg"
                    alt="Cheetah"
                    className="w-full h-48 lg:h-64 object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <span className="font-mono text-xs text-amber uppercase tracking-[0.2em]">
                Wildlife
              </span>
              <h2 className="mt-4 font-cinzel text-cream text-[clamp(28px,3.5vw,48px)] leading-tight">
                Home to Iconic Species
              </h2>
              <div className="mt-8 space-y-5">
                <p className="font-inter text-cream/70 text-base leading-relaxed">
                  Our conservancy provides critical habitat for a diverse array of wildlife, 
                  including endangered species like the Grevy's zebra, African wild dogs, 
                  and the majestic African elephant.
                </p>
                <p className="font-inter text-cream/70 text-base leading-relaxed">
                  Through dedicated anti-poaching patrols and habitat restoration, we're 
                  ensuring these magnificent creatures continue to thrive for generations to come.
                </p>
              </div>
              <Link
                to="/wildlife-monitoring-protection"
                className="mt-8 inline-flex items-center gap-2 font-mono text-sm text-amber uppercase tracking-[0.15em] hover:gap-4 transition-all"
              >
                Explore Wildlife
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Community Section */}
      <section className="relative py-20 lg:py-32 bg-sand" ref={communityRef as React.RefObject<HTMLElement>}>
        <div className="w-full px-6 lg:px-12 xl:px-20">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center max-w-6xl mx-auto">
            <div>
              <span className="font-mono text-xs text-[#2A2218]/60 uppercase tracking-[0.2em]">
                Community
              </span>
              <h2 className="mt-4 font-cinzel text-[#2A2218] text-[clamp(28px,3.5vw,48px)] leading-tight">
                Rooted in Community
              </h2>
              <div className="mt-8 space-y-5">
                <p className="font-inter text-[#2A2218]/70 text-base leading-relaxed">
                  The conservancy is owned by the people of Morupusi, Ilpolei, and Munishoi. 
                  Our people are Mukogodo Maasai, predominantly agro-pastoralists who have 
                  lived alongside wildlife for generations.
                </p>
                <p className="font-inter text-[#2A2218]/70 text-base leading-relaxed">
                  Together, we manage rangelands, run eco-tourism, and protect what matters—ensuring 
                  that conservation benefits flow directly to the community.
                </p>
              </div>
              <Link
                to="/community-livelihoods-enhancement"
                className="mt-8 inline-flex items-center gap-2 font-mono text-sm text-amber uppercase tracking-[0.15em] hover:gap-4 transition-all"
              >
                Meet the Community
                <ArrowRight size={16} />
              </Link>
            </div>

            <div className="relative">
              <div className="rounded-xl overflow-hidden shadow-card">
                <img
                  src="/community_manyatta.jpg"
                  alt="Maasai community gathering"
                  className="w-full h-[400px] lg:h-[500px] object-cover"
                />
              </div>
              <span className="block mt-4 font-mono text-xs text-[#2A2218]/50 uppercase tracking-[0.15em]">
                Community meeting, Morupusi
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Stats Section */}
      <section className="relative py-20 lg:py-32 bg-forest" ref={impactRef as React.RefObject<HTMLElement>}>
        <div className="w-full px-6 lg:px-12 xl:px-20">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="font-mono text-xs text-amber uppercase tracking-[0.2em]">
              Our Impact
            </span>
            <h2 className="mt-4 font-cinzel text-cream text-[clamp(28px,3.5vw,48px)] leading-tight">
              Conservation in Numbers
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="font-cinzel text-amber text-[clamp(36px,5vw,64px)] leading-none">
                  {stat.value}
                </div>
                <div className="mt-2 font-mono text-xs text-cream/60 uppercase tracking-[0.15em]">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 lg:py-32 bg-forest" ref={ctaRef as React.RefObject<HTMLElement>}>
        <div className="w-full px-6 lg:px-12 xl:px-20">
          <div className="relative rounded-2xl overflow-hidden">
            <img
              src="/silhouette_cta.jpg"
              alt="African sunset silhouette"
              className="w-full h-[400px] lg:h-[500px] object-cover"
            />
            <div className="absolute inset-0 bg-forest/50" />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
              <h2 className="font-cinzel text-cream text-[clamp(28px,4vw,56px)] leading-tight text-shadow-lg">
                Protect the Wild
              </h2>
              <p className="mt-4 font-inter text-cream/80 text-lg max-w-lg">
                Join us. Visit. Support. Belong. Together, we can ensure a future 
                where wildlife and communities thrive.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <Link to="/eco-tourism" className="btn-primary">
                  Plan Your Visit
                </Link>
                <Link to="/contact-us" className="btn-outline">
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
