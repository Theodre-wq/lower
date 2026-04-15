import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, Phone, MapPin, Send, Clock, Check } from 'lucide-react';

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

const ContactUs = () => {
  const infoRef = useFadeIn();
  const formRef = useFadeIn();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setSubmitted(true);
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const contactInfo = [
    {
      icon: Mail,
      title: 'Email',
      content: 'info@naibungaupper.org',
      link: 'mailto:info@naibungaupper.org',
    },
    {
      icon: Phone,
      title: 'Phone',
      content: '+254 722 000 000',
      link: 'tel:+254722000000',
    },
    {
      icon: MapPin,
      title: 'Address',
      content: 'P.O. Box 1634, Nanyuki, 10400, Kenya',
      link: '#',
    },
    {
      icon: Clock,
      title: 'Office Hours',
      content: 'Monday - Friday: 8:00 AM - 5:00 PM',
      link: null,
    },
  ];

  return (
    <div className="relative pt-20">
      {/* Hero Section */}
      <section className="relative h-[40vh] min-h-[300px] overflow-hidden">
        <div className="absolute inset-0 w-full h-full">
          <img
            src="/silhouette_cta.jpg"
            alt="Contact"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-forest/50" />
          <div className="vignette" />
        </div>

        <div className="relative z-10 flex flex-col items-center justify-center h-full px-6 text-center">
          <span className="font-mono text-xs text-amber uppercase tracking-[0.2em]">
            Get in Touch
          </span>
          <h1 className="mt-4 font-cinzel text-cream text-[clamp(28px,4vw,56px)] leading-tight text-shadow-lg">
            Contact Us
          </h1>
          <p className="mt-4 font-inter text-cream/70 text-lg max-w-2xl">
            We'd love to hear from you. Reach out for bookings, partnerships, 
            or any questions about Naibunga Upper.
          </p>
        </div>
      </section>

      {/* Contact Info & Form */}
      <section className="relative py-16 lg:py-24 bg-forest">
        <div className="w-full px-6 lg:px-12 xl:px-20">
          <div className="grid lg:grid-cols-3 gap-12 max-w-6xl mx-auto">
            {/* Contact Info */}
            <div className="lg:col-span-1" ref={infoRef as React.RefObject<HTMLDivElement>}>
              <h2 className="font-cinzel text-cream text-xl mb-8">
                Contact Information
              </h2>

              <div className="space-y-6">
                {contactInfo.map((item) => (
                  <div key={item.title} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-amber/10 flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-5 h-5 text-amber" strokeWidth={1.5} />
                    </div>
                    <div>
                      <span className="font-mono text-xs text-cream/50 uppercase tracking-wide block">
                        {item.title}
                      </span>
                      {item.link ? (
                        <a
                          href={item.link}
                          className="font-inter text-cream/70 text-sm hover:text-amber transition-colors"
                        >
                          {item.content}
                        </a>
                      ) : (
                        <span className="font-inter text-cream/70 text-sm">
                          {item.content}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-10 p-6 bg-cream/5 rounded-xl border border-cream/10">
                <h3 className="font-cinzel text-cream text-lg mb-4">
                  Visit Us
                </h3>
                <p className="font-inter text-cream/60 text-sm leading-relaxed">
                  Naibunga Upper Conservancy is located in Laikipia County, Kenya. 
                  The nearest town is Nanyuki, approximately 30km away. We recommend 
                  4WD vehicles for access to the conservancy.
                </p>
                <div className="mt-4 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-amber" strokeWidth={1.5} />
                  <span className="font-inter text-cream/60 text-sm">
                    GPS: 0.5°N, 37.0°E (approximate)
                  </span>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2" ref={formRef as React.RefObject<HTMLDivElement>}>
              <div className="bg-cream/5 backdrop-blur-sm rounded-xl p-8 border border-cream/10">
                <h2 className="font-cinzel text-cream text-xl mb-2">
                  Send Us a Message
                </h2>
                <p className="font-inter text-cream/60 text-sm mb-8">
                  Fill out the form below and we'll get back to you as soon as possible.
                </p>

                {submitted ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 rounded-full bg-amber/20 flex items-center justify-center mx-auto mb-6">
                      <Check className="w-8 h-8 text-amber" strokeWidth={1.5} />
                    </div>
                    <h3 className="font-cinzel text-cream text-2xl mb-3">
                      Message Sent
                    </h3>
                    <p className="font-inter text-cream/70 text-sm">
                      Thank you for reaching out. We'll get back to you within 2-3 business days.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label
                          htmlFor="name"
                          className="block font-mono text-xs text-cream/50 uppercase tracking-wide mb-2"
                        >
                          Your Name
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
                          placeholder="John Doe"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="email"
                          className="block font-mono text-xs text-cream/50 uppercase tracking-wide mb-2"
                        >
                          Email Address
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
                          placeholder="john@example.com"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="subject"
                        className="block font-mono text-xs text-cream/50 uppercase tracking-wide mb-2"
                      >
                        Subject
                      </label>
                      <select
                        id="subject"
                        value={formData.subject}
                        onChange={(e) =>
                          setFormData({ ...formData, subject: e.target.value })
                        }
                        required
                        className="w-full bg-cream/5 border border-cream/20 rounded-lg px-4 py-3 text-cream focus:outline-none focus:border-amber transition-colors"
                      >
                        <option value="" className="bg-forest">Select a subject</option>
                        <option value="booking" className="bg-forest">Booking Inquiry</option>
                        <option value="partnership" className="bg-forest">Partnership</option>
                        <option value="donation" className="bg-forest">Donation</option>
                        <option value="media" className="bg-forest">Media Inquiry</option>
                        <option value="general" className="bg-forest">General Question</option>
                      </select>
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
                        rows={6}
                        className="w-full bg-cream/5 border border-cream/20 rounded-lg px-4 py-3 text-cream placeholder-cream/30 focus:outline-none focus:border-amber transition-colors resize-none"
                        placeholder="How can we help you?"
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
                          Send Message
                          <Send size={16} />
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="relative py-16 lg:py-24 bg-sand">
        <div className="w-full px-6 lg:px-12 xl:px-20">
          <div className="max-w-5xl mx-auto">
            <h2 className="font-cinzel text-[#2A2218] text-2xl mb-8 text-center">
              Find Us
            </h2>
            <div className="aspect-video bg-[#2A2218]/5 rounded-xl flex items-center justify-center">
              <div className="text-center">
                <MapPin className="w-12 h-12 text-amber mx-auto mb-4" strokeWidth={1.5} />
                <p className="font-inter text-[#2A2218]/60 text-sm">
                  Interactive map coming soon
                </p>
                <p className="font-inter text-[#2A2218]/40 text-xs mt-2">
                  Laikipia County, Kenya
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactUs;
