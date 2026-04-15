import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: 'About Us', path: '/about-us' },
    { label: 'Rangelands Management', path: '/rangelands-management' },
    { label: 'Wildlife Monitoring', path: '/wildlife-monitoring-protection' },
    { label: 'Eco-Tourism', path: '/eco-tourism' },
    { label: 'News', path: '/news' },
    { label: 'Contact Us', path: '/contact-us' },
  ];

  const ecoTourismLinks = [
    { label: 'Wakumbe Hills Campsite', path: '/campsite/wakumbe-hills' },
    { label: 'Sunyai Camp Site', path: '/campsite/sunyai' },
    { label: 'Olare Onyokie Campsite', path: '/campsite/olare-onyokie' },
    { label: 'Noonkorienito Campsite', path: '/campsite/noonkorienito' },
  ];

  return (
    <footer className="relative bg-forest border-t border-cream/10">
      {/* Bush silhouette at top */}
      <div className="absolute top-0 left-0 right-0 h-24 opacity-5 -translate-y-full">
        <svg viewBox="0 0 1440 120" className="w-full h-full" preserveAspectRatio="none">
          <path
            fill="currentColor"
            className="text-cream"
            d="M0,120 L0,90 Q200,60 400,90 Q600,120 800,70 Q1000,40 1200,80 Q1400,100 1440,70 L1440,120 Z"
          />
        </svg>
      </div>

      <div className="w-full px-6 lg:px-12 xl:px-20 py-16 lg:py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link to="/" className="font-cinzel text-cream text-xl tracking-[0.15em]">
              NAIBUNGA
            </Link>
            <p className="mt-4 font-inter text-cream/60 text-sm leading-relaxed">
              Community-owned conservation in Laikipia, Kenya. Protecting wildlife, 
              empowering people since 2004.
            </p>
            
            {/* Contact Info */}
            <div className="mt-6 space-y-3">
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-amber" strokeWidth={1.5} />
                <span className="font-inter text-cream/60 text-sm">
                  info@naibungaupper.org
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-amber" strokeWidth={1.5} />
                <span className="font-inter text-cream/60 text-sm">
                  +254 722 000 000
                </span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-amber" strokeWidth={1.5} />
                <span className="font-inter text-cream/60 text-sm">
                  P.O. Box 1634, Nanyuki, Kenya
                </span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-cinzel text-cream text-sm uppercase tracking-[0.15em] mb-6">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="font-inter text-cream/60 text-sm hover:text-amber transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Eco-Tourism */}
          <div>
            <h4 className="font-cinzel text-cream text-sm uppercase tracking-[0.15em] mb-6">
              Eco-Tourism
            </h4>
            <ul className="space-y-3">
              {ecoTourismLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="font-inter text-cream/60 text-sm hover:text-amber transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-cinzel text-cream text-sm uppercase tracking-[0.15em] mb-6">
              Stay Updated
            </h4>
            <p className="font-inter text-cream/60 text-sm mb-4">
              Subscribe to our newsletter for conservation updates and news.
            </p>
            <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 bg-cream/5 border border-cream/20 rounded-lg px-4 py-2 text-cream text-sm placeholder-cream/30 focus:outline-none focus:border-amber transition-colors"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-amber text-cream text-sm rounded-lg hover:bg-amber/90 transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-cream/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="font-inter text-cream/40 text-sm">
              © {currentYear} Naibunga Upper Conservancy. All rights reserved.
            </p>

            <div className="flex items-center gap-6">
              <Link
                to="#"
                className="font-inter text-cream/40 text-sm hover:text-cream/70 transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                to="#"
                className="font-inter text-cream/40 text-sm hover:text-cream/70 transition-colors"
              >
                Terms of Use
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
