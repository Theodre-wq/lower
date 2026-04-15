import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FileText, Download, Calendar, ExternalLink } from 'lucide-react';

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

const Publications = () => {
  const listRef = useFadeIn();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const publications = [
    {
      title: 'Naibunga Upper Conservancy: 20-Year Impact Report',
      description: 'A comprehensive review of conservation outcomes, community benefits, and lessons learned over two decades of community-led conservation.',
      date: 'March 2024',
      type: 'Report',
      size: '4.2 MB',
    },
    {
      title: 'Wildlife Survey 2023: Population Trends and Distribution',
      description: 'Detailed findings from our annual wildlife census, including population estimates for key species and habitat assessment.',
      date: 'January 2024',
      type: 'Research',
      size: '2.8 MB',
    },
    {
      title: 'Rangelands Management Best Practices Guide',
      description: 'A practical guide to planned grazing, water management, and grassland restoration based on our experience.',
      date: 'November 2023',
      type: 'Guide',
      size: '1.5 MB',
    },
    {
      title: 'Community Livelihoods Assessment 2023',
      description: 'Analysis of economic impact, employment creation, and benefit sharing from conservation activities.',
      date: 'October 2023',
      type: 'Report',
      size: '3.1 MB',
    },
    {
      title: 'Human-Wildlife Conflict Mitigation Strategies',
      description: 'Case studies and recommendations for reducing conflict between communities and wildlife.',
      date: 'August 2023',
      type: 'Research',
      size: '2.2 MB',
    },
    {
      title: 'Eco-Tourism Development Plan 2023-2028',
      description: 'Strategic plan for sustainable tourism growth, including new facilities and community benefit programs.',
      date: 'June 2023',
      type: 'Plan',
      size: '5.7 MB',
    },
    {
      title: 'Annual Report 2022',
      description: 'Year-in-review covering all aspects of conservancy operations, achievements, and financials.',
      date: 'March 2023',
      type: 'Report',
      size: '6.3 MB',
    },
    {
      title: 'Conservancy Governance Framework',
      description: 'Documentation of our governance structure, policies, and community participation mechanisms.',
      date: 'January 2023',
      type: 'Policy',
      size: '1.8 MB',
    },
  ];

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Report':
        return 'bg-blue-500/20 text-blue-300';
      case 'Research':
        return 'bg-purple-500/20 text-purple-300';
      case 'Guide':
        return 'bg-green-500/20 text-green-300';
      case 'Plan':
        return 'bg-amber/20 text-amber';
      case 'Policy':
        return 'bg-red-500/20 text-red-300';
      default:
        return 'bg-cream/10 text-cream/60';
    }
  };

  return (
    <div className="relative pt-20">
      {/* Hero Section */}
      <section className="relative h-[40vh] min-h-[300px] overflow-hidden">
        <div className="absolute inset-0 w-full h-full">
          <img
            src="/ranger_patrol.jpg"
            alt="Publications"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-forest/50" />
          <div className="vignette" />
        </div>

        <div className="relative z-10 flex flex-col items-center justify-center h-full px-6 text-center">
          <span className="font-mono text-xs text-amber uppercase tracking-[0.2em]">
            Resources
          </span>
          <h1 className="mt-4 font-cinzel text-cream text-[clamp(28px,4vw,56px)] leading-tight text-shadow-lg">
            Publications
          </h1>
          <p className="mt-4 font-inter text-cream/70 text-lg max-w-2xl">
            Reports, research, and resources from Naibunga Upper Conservancy
          </p>
        </div>
      </section>

      {/* Publications List */}
      <section className="relative py-16 lg:py-24 bg-forest" ref={listRef as React.RefObject<HTMLElement>}>
        <div className="w-full px-6 lg:px-12 xl:px-20">
          <div className="max-w-5xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
              <h2 className="font-cinzel text-cream text-2xl">
                All Publications
              </h2>
              <div className="flex gap-2">
                <select className="bg-cream/5 border border-cream/20 rounded-lg px-4 py-2 text-cream text-sm focus:outline-none focus:border-amber">
                  <option value="">All Types</option>
                  <option value="report">Reports</option>
                  <option value="research">Research</option>
                  <option value="guide">Guides</option>
                  <option value="plan">Plans</option>
                  <option value="policy">Policies</option>
                </select>
              </div>
            </div>

            <div className="space-y-4">
              {publications.map((pub) => (
                <div
                  key={pub.title}
                  className="bg-cream/5 backdrop-blur-sm rounded-xl p-6 border border-cream/10 hover:border-amber/30 transition-all group"
                >
                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-3 mb-3">
                        <span className={`inline-block px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wide ${getTypeColor(pub.type)}`}>
                          {pub.type}
                        </span>
                        <div className="flex items-center gap-2 text-cream/50">
                          <Calendar size={12} strokeWidth={1.5} />
                          <span className="font-inter text-xs">{pub.date}</span>
                        </div>
                      </div>
                      <h3 className="font-cinzel text-cream text-lg mb-2 group-hover:text-amber transition-colors">
                        {pub.title}
                      </h3>
                      <p className="font-inter text-cream/60 text-sm leading-relaxed">
                        {pub.description}
                      </p>
                    </div>

                    <div className="flex items-center gap-4 lg:flex-col lg:items-end">
                      <span className="font-inter text-cream/40 text-xs">
                        {pub.size}
                      </span>
                      <div className="flex gap-2">
                        <button className="flex items-center gap-2 px-4 py-2 bg-amber/10 rounded-lg text-amber text-sm hover:bg-amber/20 transition-colors">
                          <Download size={16} strokeWidth={1.5} />
                          <span className="hidden sm:inline">Download</span>
                        </button>
                        <button className="flex items-center gap-2 px-4 py-2 border border-cream/20 rounded-lg text-cream/70 text-sm hover:border-amber hover:text-amber transition-colors">
                          <ExternalLink size={16} strokeWidth={1.5} />
                          <span className="hidden sm:inline">View</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 text-center">
              <button className="btn-outline">
                Load More
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Submit Publication */}
      <section className="relative py-16 lg:py-24 bg-sand">
        <div className="w-full px-6 lg:px-12 xl:px-20">
          <div className="max-w-2xl mx-auto text-center">
            <FileText className="w-12 h-12 text-amber mx-auto mb-4" strokeWidth={1.5} />
            <h2 className="font-cinzel text-[#2A2218] text-2xl">
              Have a Publication to Share?
            </h2>
            <p className="mt-4 font-inter text-[#2A2218]/70 text-base">
              If you've conducted research or produced materials related to Naibunga Upper 
              Conservancy, we'd love to feature them in our publications library.
            </p>
            <div className="mt-8">
              <a 
                href="mailto:info@naibungaupper.org" 
                className="inline-block px-6 py-3 bg-amber text-cream text-sm rounded-lg hover:bg-amber/90 transition-colors"
              >
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Publications;
