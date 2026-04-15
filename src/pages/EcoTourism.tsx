import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Tent, MapPin, Star, ArrowRight } from 'lucide-react';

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

const EcoTourism = () => {
  const introRef = useFadeIn();
  const campsitesRef = useFadeIn();
  const experienceRef = useFadeIn();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const campsites = [
    {
      name: 'Wakumbe Hills Campsite',
      slug: 'wakumbe-hills',
      description: 'Panoramic views of the conservancy from elevated terrain.',
      image: '/lodge_night.jpg',
      features: ['Hilltop views', 'Sunrise watching', 'Bird watching'],
    },
    {
      name: 'Sunyai Camp Site',
      slug: 'sunyai',
      description: 'Riverside camping with abundant wildlife sightings.',
      image: '/landscape_acacia.jpg',
      features: ['River access', 'Wildlife corridor', 'Fishing'],
    },
    {
      name: 'Olare Onyokie Campsite',
      slug: 'olare-onyokie',
      description: 'Traditional Maasai cultural experience.',
      image: '/community_manyatta.jpg',
      features: ['Cultural visits', 'Manyatta tours', 'Local guides'],
    },
    {
      name: 'Noonkorienito Campsite',
      slug: 'noonkorienito',
      description: 'Secluded wilderness experience under the stars.',
      image: '/night_sky.jpg',
      features: ['Star gazing', 'Night drives', 'Remote location'],
    },
  ];

  return (
    <div className="relative pt-20">
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[400px] overflow-hidden">
        <div className="absolute inset-0 w-full h-full">
          <img
            src="/lodge_night.jpg"
            alt="Star beds under African sky"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-forest/50" />
          <div className="vignette" />
        </div>

        <div className="relative z-10 flex flex-col items-center justify-center h-full px-6 text-center">
          <span className="font-mono text-xs text-amber uppercase tracking-[0.2em]">
            Eco-Tourism
          </span>
          <h1 className="mt-4 font-cinzel text-cream text-[clamp(32px,5vw,72px)] leading-tight text-shadow-lg">
            Experience the Wild
          </h1>
          <p className="mt-4 font-inter text-cream/70 text-lg max-w-2xl">
            Discover the magic of Naibunga Upper. Your visit supports community 
            conservation and creates lasting memories.
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="relative py-20 lg:py-28 bg-forest" ref={introRef as React.RefObject<HTMLElement>}>
        <div className="w-full px-6 lg:px-12 xl:px-20">
          <div className="max-w-4xl mx-auto text-center">
            <p className="font-inter text-cream/70 text-lg leading-relaxed">
              Our eco-tourism program offers visitors an authentic African wilderness 
              experience while directly supporting community conservation efforts. From 
              camping under the stars to guided wildlife walks, every activity is designed 
              to connect you with nature and the people who protect it.
            </p>
          </div>
        </div>
      </section>

      {/* Campsites */}
      <section className="relative py-20 lg:py-28 bg-forest" ref={campsitesRef as React.RefObject<HTMLElement>}>
        <div className="w-full px-6 lg:px-12 xl:px-20">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="font-mono text-xs text-amber uppercase tracking-[0.2em]">
              Our Campsites
            </span>
            <h2 className="mt-4 font-cinzel text-cream text-[clamp(24px,3vw,40px)] leading-tight">
              Choose Your Adventure
            </h2>
            <p className="mt-4 font-inter text-cream/60 text-base">
              Each campsite offers a unique experience. All are community-run and 
              profits directly support conservation efforts.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {campsites.map((campsite) => (
              <Link
                key={campsite.slug}
                to={`/campsite/${campsite.slug}`}
                className="group relative rounded-xl overflow-hidden shadow-card"
              >
                <div className="aspect-[4/3]">
                  <img
                    src={campsite.image}
                    alt={campsite.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-forest via-forest/50 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="flex items-center gap-2 mb-2">
                    <Tent className="w-4 h-4 text-amber" strokeWidth={1.5} />
                    <span className="font-mono text-xs text-amber uppercase tracking-wide">
                      Campsite
                    </span>
                  </div>
                  <h3 className="font-cinzel text-cream text-xl mb-2">
                    {campsite.name}
                  </h3>
                  <p className="font-inter text-cream/70 text-sm mb-4">
                    {campsite.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {campsite.features.map((feature) => (
                      <span
                        key={feature}
                        className="px-3 py-1 bg-cream/10 rounded-full text-xs text-cream/70"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-2 font-mono text-xs text-amber uppercase tracking-wide opacity-0 group-hover:opacity-100 transition-opacity">
                    View details
                    <ArrowRight size={12} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="relative py-20 lg:py-28 bg-sand" ref={experienceRef as React.RefObject<HTMLElement>}>
        <div className="w-full px-6 lg:px-12 xl:px-20">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center max-w-6xl mx-auto">
            <div>
              <span className="font-mono text-xs text-[#2A2218]/60 uppercase tracking-[0.2em]">
                The Experience
              </span>
              <h2 className="mt-4 font-cinzel text-[#2A2218] text-[clamp(24px,3vw,40px)] leading-tight">
                More Than a Safari
              </h2>
              <div className="mt-8 space-y-5">
                <p className="font-inter text-[#2A2218]/70 text-base leading-relaxed">
                  When you visit Naibunga Upper, you're not just a tourist—you're a 
                  partner in conservation. Your visit fees directly support our 
                  rangers, community programs, and wildlife protection efforts.
                </p>
                <p className="font-inter text-[#2A2218]/70 text-base leading-relaxed">
                  Our guided experiences are led by community members who know this 
                  land intimately. They'll share stories of the wildlife, the landscape, 
                  and the people who have called this place home for generations.
                </p>
              </div>

              <div className="mt-8 space-y-4">
                <div className="flex items-center gap-3">
                  <Star className="w-5 h-5 text-amber" strokeWidth={1.5} />
                  <span className="font-inter text-[#2A2218]/70 text-sm">
                    Guided game drives and walks
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Star className="w-5 h-5 text-amber" strokeWidth={1.5} />
                  <span className="font-inter text-[#2A2218]/70 text-sm">
                    Cultural visits to Maasai manyattas
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Star className="w-5 h-5 text-amber" strokeWidth={1.5} />
                  <span className="font-inter text-[#2A2218]/70 text-sm">
                    Bird watching with expert guides
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Star className="w-5 h-5 text-amber" strokeWidth={1.5} />
                  <span className="font-inter text-[#2A2218]/70 text-sm">
                    Night drives and star gazing
                  </span>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="rounded-xl overflow-hidden shadow-card">
                <img
                  src="/wildlife_giraffe.jpg"
                  alt="Wildlife experience"
                  className="w-full h-[450px] lg:h-[550px] object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-20 lg:py-28 bg-forest">
        <div className="w-full px-6 lg:px-12 xl:px-20">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-cinzel text-cream text-[clamp(24px,3vw,40px)] leading-tight">
              Ready to Visit?
            </h2>
            <p className="mt-4 font-inter text-cream/70 text-base">
              Contact us to plan your trip and learn more about availability, 
              pricing, and what to expect.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact-us" className="btn-primary">
                Contact Us
              </Link>
              <a 
                href="mailto:info@naibungaupper.org" 
                className="btn-outline"
              >
                Email Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default EcoTourism;
