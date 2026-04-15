import { useRef, useLayoutEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface WildlifeSectionProps {
  className?: string;
}

const wildlifeData = [
  { name: "Grevy's Zebra", image: '/wildlife_zebra.jpg' },
  { name: 'Reticulated Giraffe', image: '/wildlife_giraffe.jpg' },
  { name: 'Cheetah', image: '/wildlife_cheetah.jpg' },
  { name: 'African Wild Dog', image: '/wildlife_wilddog.jpg' },
  { name: 'Lion', image: '/wildlife_lion.jpg' },
  { name: 'Elephant', image: '/hero_elephant.jpg' },
];

const WildlifeSection = ({ className = '' }: WildlifeSectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=140%',
          pin: true,
          scrub: 0.6,
        },
      });

      // ENTRANCE (0-30%)
      scrollTl.fromTo(
        bgRef.current,
        { scale: 1.08, opacity: 0.7 },
        { scale: 1, opacity: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(
        labelRef.current,
        { y: '-6vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(
        carouselRef.current,
        { x: '60vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0.05
      );

      scrollTl.fromTo(
        ctaRef.current,
        { y: '8vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.15
      );

      // SETTLE (30-70%) - hold

      // EXIT (70-100%)
      scrollTl.fromTo(
        carouselRef.current,
        { x: 0, opacity: 1 },
        { x: '-55vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        labelRef.current,
        { opacity: 1 },
        { opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        ctaRef.current,
        { opacity: 1 },
        { opacity: 0, ease: 'power2.in' },
        0.72
      );

      scrollTl.fromTo(
        bgRef.current,
        { y: 0, scale: 1 },
        { y: '-8vh', scale: 1.05, ease: 'none' },
        0.7
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % wildlifeData.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + wildlifeData.length) % wildlifeData.length);
  };

  return (
    <section
      ref={sectionRef}
      id="wildlife"
      className={`section-pinned ${className}`}
    >
      {/* Background */}
      <div
        ref={bgRef}
        className="absolute inset-0 w-full h-full"
        style={{ willChange: 'transform' }}
      >
        <img
          src="/landscape_acacia.jpg"
          alt="African bush landscape"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-forest/50" />
        <div className="vignette" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col h-full px-6 lg:px-12">
        {/* Label */}
        <span
          ref={labelRef}
          className="absolute top-[8vh] left-[6vw] font-mono text-xs text-cream/70 uppercase tracking-[0.2em]"
        >
          Wildlife
        </span>

        {/* Carousel */}
        <div className="flex-1 flex items-center justify-center">
          <div
            ref={carouselRef}
            className="relative w-full max-w-6xl"
          >
            {/* Cards container */}
            <div className="flex items-center justify-center gap-4 lg:gap-6">
              {/* Prev button */}
              <button
                onClick={prevSlide}
                className="hidden lg:flex items-center justify-center w-12 h-12 rounded-full border border-cream/30 text-cream hover:bg-cream/10 transition-colors"
              >
                <ChevronLeft size={24} />
              </button>

              {/* Cards */}
              <div className="flex gap-4 lg:gap-6 overflow-hidden">
                {wildlifeData.map((animal, index) => {
                  const offset = index - currentIndex;
                  const isVisible = Math.abs(offset) <= 1;
                  
                  return (
                    <div
                      key={animal.name}
                      className={`relative flex-shrink-0 w-[70vw] md:w-[40vw] lg:w-[26vw] h-[45vh] lg:h-[54vh] rounded-lg overflow-hidden shadow-card transition-all duration-500 ${
                        isVisible ? 'opacity-100' : 'opacity-0 absolute'
                      }`}
                      style={{
                        transform: `translateX(${-offset * 108}%) scale(${
                          offset === 0 ? 1 : 0.9
                        })`,
                        zIndex: offset === 0 ? 10 : 5,
                      }}
                    >
                      <img
                        src={animal.image}
                        alt={animal.name}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-forest/70 via-transparent to-transparent" />
                      <div className="absolute bottom-6 left-6 right-6">
                        <h3 className="font-cinzel text-cream text-xl lg:text-2xl">
                          {animal.name}
                        </h3>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Next button */}
              <button
                onClick={nextSlide}
                className="hidden lg:flex items-center justify-center w-12 h-12 rounded-full border border-cream/30 text-cream hover:bg-cream/10 transition-colors"
              >
                <ChevronRight size={24} />
              </button>
            </div>

            {/* Mobile controls */}
            <div className="flex lg:hidden justify-center gap-4 mt-6">
              <button
                onClick={prevSlide}
                className="flex items-center justify-center w-10 h-10 rounded-full border border-cream/30 text-cream"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={nextSlide}
                className="flex items-center justify-center w-10 h-10 rounded-full border border-cream/30 text-cream"
              >
                <ChevronRight size={20} />
              </button>
            </div>

            {/* Dots */}
            <div className="flex justify-center gap-2 mt-6">
              {wildlifeData.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === currentIndex
                      ? 'bg-amber w-6'
                      : 'bg-cream/40 hover:bg-cream/60'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="absolute bottom-[8vh] left-1/2 -translate-x-1/2">
          <button ref={ctaRef} className="btn-outline">
            View species guide
          </button>
        </div>
      </div>
    </section>
  );
};

export default WildlifeSection;
