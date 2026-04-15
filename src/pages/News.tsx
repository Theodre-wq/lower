import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Calendar, ArrowRight } from 'lucide-react';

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

const News = () => {
  const featuredRef = useFadeIn();
  const listRef = useFadeIn();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const featuredNews = {
    title: 'Conservancy Celebrates 20 Years of Community-Led Conservation',
    excerpt: 'Two decades after its establishment, Naibunga Upper Conservancy reflects on its journey of protecting wildlife while empowering local communities. From humble beginnings to a model for community conservation in Kenya.',
    date: 'March 15, 2024',
    image: '/community_manyatta.jpg',
    category: 'Milestone',
  };

  const newsItems = [
    {
      title: 'New Ranger Training Program Launches',
      excerpt: 'Twenty community members begin intensive training to join our ranger team.',
      date: 'February 28, 2024',
      category: 'Programs',
    },
    {
      title: 'Grevy\'s Zebra Population Shows Positive Growth',
      excerpt: 'Latest survey indicates increasing numbers of this endangered species within the conservancy.',
      date: 'February 10, 2024',
      category: 'Wildlife',
    },
    {
      title: 'Partnership with Local Schools Expands',
      excerpt: 'Conservation education program now reaches over 500 students across five schools.',
      date: 'January 25, 2024',
      category: 'Education',
    },
    {
      title: 'New Campsite Opens for Visitors',
      excerpt: 'Wakumbe Hills Campsite officially opens, offering stunning panoramic views.',
      date: 'January 15, 2024',
      category: 'Eco-Tourism',
    },
    {
      title: 'Community Health Camp Serves 1,000+ Residents',
      excerpt: 'Free medical services provided to conservancy community members.',
      date: 'December 20, 2023',
      category: 'Community',
    },
    {
      title: 'Rangelands Restoration Project Shows Results',
      excerpt: 'Grass cover increases by 40% following two years of planned grazing.',
      date: 'December 5, 2023',
      category: 'Conservation',
    },
  ];

  return (
    <div className="relative pt-20">
      {/* Hero Section */}
      <section className="relative h-[40vh] min-h-[300px] overflow-hidden">
        <div className="absolute inset-0 w-full h-full">
          <img
            src="/landscape_acacia.jpg"
            alt="News"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-forest/50" />
          <div className="vignette" />
        </div>

        <div className="relative z-10 flex flex-col items-center justify-center h-full px-6 text-center">
          <span className="font-mono text-xs text-amber uppercase tracking-[0.2em]">
            Latest Updates
          </span>
          <h1 className="mt-4 font-cinzel text-cream text-[clamp(28px,4vw,56px)] leading-tight text-shadow-lg">
            News & Updates
          </h1>
        </div>
      </section>

      {/* Featured News */}
      <section className="relative py-16 lg:py-24 bg-forest" ref={featuredRef as React.RefObject<HTMLElement>}>
        <div className="w-full px-6 lg:px-12 xl:px-20">
          <div className="max-w-5xl mx-auto">
            <span className="font-mono text-xs text-amber uppercase tracking-[0.2em]">
              Featured
            </span>
            <div className="mt-6 grid lg:grid-cols-2 gap-8 items-center">
              <div className="rounded-xl overflow-hidden shadow-card">
                <img
                  src={featuredNews.image}
                  alt={featuredNews.title}
                  className="w-full h-64 lg:h-80 object-cover"
                />
              </div>
              <div>
                <span className="inline-block px-3 py-1 bg-amber/20 rounded-full text-xs font-mono text-amber uppercase tracking-wide">
                  {featuredNews.category}
                </span>
                <h2 className="mt-4 font-cinzel text-cream text-2xl lg:text-3xl leading-tight">
                  {featuredNews.title}
                </h2>
                <div className="mt-3 flex items-center gap-2 text-cream/50">
                  <Calendar size={14} strokeWidth={1.5} />
                  <span className="font-inter text-sm">{featuredNews.date}</span>
                </div>
                <p className="mt-4 font-inter text-cream/70 text-base leading-relaxed">
                  {featuredNews.excerpt}
                </p>
                <button className="mt-6 inline-flex items-center gap-2 font-mono text-sm text-amber uppercase tracking-[0.15em] hover:gap-4 transition-all">
                  Read More
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* News List */}
      <section className="relative py-16 lg:py-24 bg-forest" ref={listRef as React.RefObject<HTMLElement>}>
        <div className="w-full px-6 lg:px-12 xl:px-20">
          <div className="max-w-5xl mx-auto">
            <h2 className="font-cinzel text-cream text-2xl mb-8">
              Recent News
            </h2>

            <div className="grid md:grid-cols-2 gap-6">
              {newsItems.map((item) => (
                <div
                  key={item.title}
                  className="bg-cream/5 backdrop-blur-sm rounded-xl p-6 border border-cream/10 hover:border-amber/30 transition-all cursor-pointer group"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="inline-block px-3 py-1 bg-cream/10 rounded-full text-xs font-mono text-cream/60 uppercase tracking-wide">
                      {item.category}
                    </span>
                    <div className="flex items-center gap-2 text-cream/50">
                      <Calendar size={12} strokeWidth={1.5} />
                      <span className="font-inter text-xs">{item.date}</span>
                    </div>
                  </div>
                  <h3 className="font-cinzel text-cream text-lg mb-2 group-hover:text-amber transition-colors">
                    {item.title}
                  </h3>
                  <p className="font-inter text-cream/60 text-sm leading-relaxed">
                    {item.excerpt}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-12 text-center">
              <button className="btn-outline">
                Load More News
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="relative py-16 lg:py-24 bg-sand">
        <div className="w-full px-6 lg:px-12 xl:px-20">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="font-cinzel text-[#2A2218] text-2xl">
              Stay Updated
            </h2>
            <p className="mt-4 font-inter text-[#2A2218]/70 text-base">
              Subscribe to our newsletter for the latest news, conservation updates, 
              and stories from Naibunga Upper.
            </p>
            <form className="mt-8 flex flex-col sm:flex-row gap-3" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 bg-[#2A2218]/5 border border-[#2A2218]/20 rounded-lg px-4 py-3 text-[#2A2218] text-sm placeholder-[#2A2218]/40 focus:outline-none focus:border-amber transition-colors"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-amber text-cream text-sm rounded-lg hover:bg-amber/90 transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default News;
