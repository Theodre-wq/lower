import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';

interface DropdownItem {
  label: string;
  path: string;
}

interface NavItem {
  label: string;
  path?: string;
  dropdown?: DropdownItem[];
}

const navItems: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about-us' },
  {
    label: 'What we do',
    dropdown: [
      { label: 'Rangelands Management', path: '/rangelands-management' },
      { label: 'Wildlife Monitoring & Protection', path: '/wildlife-monitoring-protection' },
      { label: 'Community Livelihoods Enhancement', path: '/community-livelihoods-enhancement' },
      { label: 'Peace & Security Enhancement', path: '/peace-security-enhancement' },
    ],
  },
  {
    label: 'Eco-Tourism',
    dropdown: [
      { label: 'Wakumbe Hills Campsite', path: '/campsite/wakumbe-hills' },
      { label: 'Sunyai Camp Site', path: '/campsite/sunyai' },
      { label: 'Olare Onyokie Campsite', path: '/campsite/olare-onyokie' },
      { label: 'Noonkorienito Campsite', path: '/campsite/noonkorienito' },
    ],
  },
  { label: 'News', path: '/news' },
  {
    label: 'Resources',
    dropdown: [
      { label: 'Publications', path: '/publications' },
    ],
  },
  { label: 'Contact Us', path: '/contact-us' },
];

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileActiveDropdown, setMobileActiveDropdown] = useState<string | null>(null);
  const dropdownRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (!target.closest('.dropdown-container')) {
        setActiveDropdown(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setActiveDropdown(null);
    setMobileActiveDropdown(null);
  }, [location.pathname]);

  const handleDropdownToggle = (label: string) => {
    setActiveDropdown(activeDropdown === label ? null : label);
  };

  const handleMobileDropdownToggle = (label: string) => {
    setMobileActiveDropdown(mobileActiveDropdown === label ? null : label);
  };

  const isActive = (path?: string) => {
    if (!path) return false;
    return location.pathname === path || location.pathname.startsWith(path + '/');
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-[1000] transition-all duration-500 ${
          isScrolled
            ? 'bg-forest/95 backdrop-blur-md py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="w-full px-6 lg:px-12 flex items-center justify-between">
          {/* Logo */}
          <Link
            to="/"
            className="font-cinzel text-cream text-lg tracking-[0.2em] hover:text-amber transition-colors"
          >
            NAIBUNGA
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <div
                key={item.label}
                className="dropdown-container relative"
                ref={(el) => { dropdownRefs.current[item.label] = el; }}
              >
                {item.dropdown ? (
                  <div className="relative">
                    <button
                      onClick={() => handleDropdownToggle(item.label)}
                      className={`flex items-center gap-1 px-4 py-2 font-inter text-sm transition-colors tracking-wide ${
                        activeDropdown === item.label || item.dropdown.some(d => isActive(d.path))
                          ? 'text-amber'
                          : 'text-cream/80 hover:text-cream'
                      }`}
                    >
                      {item.label}
                      <ChevronDown
                        size={14}
                        className={`transition-transform duration-300 ${
                          activeDropdown === item.label ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {/* Dropdown Menu */}
                    <div
                      className={`absolute top-full left-0 mt-2 w-64 bg-forest/98 backdrop-blur-md rounded-lg border border-cream/10 shadow-card overflow-hidden transition-all duration-300 ${
                        activeDropdown === item.label
                          ? 'opacity-100 visible translate-y-0'
                          : 'opacity-0 invisible -translate-y-2'
                      }`}
                    >
                      {item.dropdown.map((dropdownItem) => (
                        <Link
                          key={dropdownItem.path}
                          to={dropdownItem.path}
                          className={`block px-5 py-3 font-inter text-sm transition-all ${
                            isActive(dropdownItem.path)
                              ? 'text-amber bg-amber/10'
                              : 'text-cream/70 hover:text-cream hover:bg-cream/5'
                          }`}
                        >
                          {dropdownItem.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : (
                  <Link
                    to={item.path!}
                    className={`px-4 py-2 font-inter text-sm transition-colors tracking-wide ${
                      isActive(item.path)
                        ? 'text-amber'
                        : 'text-cream/80 hover:text-cream'
                    }`}
                  >
                    {item.label}
                  </Link>
                )}
              </div>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-cream p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-[999] bg-forest/98 backdrop-blur-lg transition-all duration-500 lg:hidden ${
          isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
      >
        <div className="flex flex-col items-start justify-start h-full pt-24 px-8 gap-2 overflow-y-auto">
          {navItems.map((item) => (
            <div key={item.label} className="w-full">
              {item.dropdown ? (
                <div className="w-full">
                  <button
                    onClick={() => handleMobileDropdownToggle(item.label)}
                    className="w-full flex items-center justify-between py-3 font-cinzel text-xl text-cream hover:text-amber transition-colors tracking-wide"
                  >
                    {item.label}
                    <ChevronDown
                      size={20}
                      className={`transition-transform duration-300 ${
                        mobileActiveDropdown === item.label ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {/* Mobile Dropdown */}
                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      mobileActiveDropdown === item.label
                        ? 'max-h-96 opacity-100'
                        : 'max-h-0 opacity-0'
                    }`}
                  >
                    {item.dropdown.map((dropdownItem) => (
                      <Link
                        key={dropdownItem.path}
                        to={dropdownItem.path}
                        className={`block pl-6 py-2 font-inter text-sm transition-colors ${
                          isActive(dropdownItem.path)
                            ? 'text-amber'
                            : 'text-cream/60 hover:text-cream'
                        }`}
                      >
                        {dropdownItem.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <Link
                  to={item.path!}
                  className={`block py-3 font-cinzel text-xl transition-colors tracking-wide ${
                    isActive(item.path)
                      ? 'text-amber'
                      : 'text-cream hover:text-amber'
                  }`}
                >
                  {item.label}
                </Link>
              )}
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Navigation;
