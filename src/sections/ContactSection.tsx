import { useRef, useLayoutEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface ContactSectionProps {
  className?: string;
}

const ContactSection = ({ className = '' }: ContactSectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Left column animation
      gsap.fromTo(
        leftRef.current,
        { x: '-4vw', opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            end: 'top 55%',
            scrub: true,
          },
        }
      );

      // Form animation
      gsap.fromTo(
        formRef.current,
        { x: '4vw', opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            end: 'top 50%',
            scrub: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className={`relative min-h-screen bg-forest py-20 lg:py-32 ${className}`}
    >
      {/* Bush silhouette at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-32 opacity-10">
        <svg viewBox="0 0 1440 120" className="w-full h-full" preserveAspectRatio="none">
          <path
            fill="currentColor"
            className="text-cream"
            d="M0,120 L0,90 Q200,60 400,90 Q600,120 800,70 Q1000,40 1200,80 Q1400,100 1440,70 L1440,120 Z"
          />
        </svg>
      </div>

      <div className="relative z-10 w-full px-6 lg:px-12 xl:px-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start max-w-6xl mx-auto">
          {/* Left column - Contact info */}
          <div ref={leftRef}>
            <h2 className="font-cinzel text-cream text-[clamp(32px,4vw,56px)] leading-tight">
              GET IN TOUCH
            </h2>

            <p className="mt-6 font-inter text-cream/70 text-base lg:text-lg leading-relaxed max-w-md">
              Whether you're planning a visit, seeking partnership opportunities,
              or want to support our conservation efforts, we'd love to hear from
              you.
            </p>

            <div className="mt-10 space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-amber/10 flex items-center justify-center">
                  <Mail className="w-5 h-5 text-amber" strokeWidth={1.5} />
                </div>
                <div>
                  <span className="font-mono text-xs text-cream/50 uppercase tracking-wide">
                    Email
                  </span>
                  <p className="font-inter text-cream text-sm">
                    info@naibungaupper.org
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-amber/10 flex items-center justify-center">
                  <Phone className="w-5 h-5 text-amber" strokeWidth={1.5} />
                </div>
                <div>
                  <span className="font-mono text-xs text-cream/50 uppercase tracking-wide">
                    Phone
                  </span>
                  <p className="font-inter text-cream text-sm">
                    +254 722 000 000
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-amber/10 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-amber" strokeWidth={1.5} />
                </div>
                <div>
                  <span className="font-mono text-xs text-cream/50 uppercase tracking-wide">
                    Address
                  </span>
                  <p className="font-inter text-cream text-sm">
                    P.O. Box 1634, Nanyuki, 10400, Kenya
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right column - Form */}
          <div
            ref={formRef}
            className="bg-cream/5 backdrop-blur-sm rounded-xl p-8 border border-cream/10"
          >
            {submitted ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 rounded-full bg-amber/20 flex items-center justify-center mx-auto mb-6">
                  <Send className="w-8 h-8 text-amber" strokeWidth={1.5} />
                </div>
                <h3 className="font-cinzel text-cream text-2xl mb-3">
                  Message Sent
                </h3>
                <p className="font-inter text-cream/70 text-sm">
                  Thank you for reaching out. We'll get back to you soon.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block font-mono text-xs text-cream/50 uppercase tracking-wide mb-2"
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    required
                    className="w-full bg-cream/5 border border-cream/20 rounded-lg px-4 py-3 text-cream placeholder-cream/30 focus:outline-none focus:border-amber transition-colors"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block font-mono text-xs text-cream/50 uppercase tracking-wide mb-2"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    required
                    className="w-full bg-cream/5 border border-cream/20 rounded-lg px-4 py-3 text-cream placeholder-cream/30 focus:outline-none focus:border-amber transition-colors"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block font-mono text-xs text-cream/50 uppercase tracking-wide mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    required
                    rows={5}
                    className="w-full bg-cream/5 border border-cream/20 rounded-lg px-4 py-3 text-cream placeholder-cream/30 focus:outline-none focus:border-amber transition-colors resize-none"
                    placeholder="How can we help?"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full btn-primary flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <span className="animate-pulse">Sending...</span>
                  ) : (
                    <>
                      Send message
                      <Send size={16} />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-20 pt-8 border-t border-cream/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="font-inter text-cream/40 text-sm">
              © {new Date().getFullYear()} Naibunga Upper Conservancy. All rights
              reserved.
            </p>

            <div className="flex items-center gap-6">
              <a
                href="#"
                className="font-inter text-cream/40 text-sm hover:text-cream/70 transition-colors"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="font-inter text-cream/40 text-sm hover:text-cream/70 transition-colors"
              >
                Terms of Use
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
