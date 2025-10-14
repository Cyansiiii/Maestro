import React, { useEffect, useRef, useState } from 'react';
import { Button } from './ui/button';

const CTASection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="py-20 sm:py-28 relative overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #63E6BE 0%, #A0E9C6 100%)'
      }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div
          className={`text-center max-w-3xl mx-auto transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Start Growing with Maestro Now
          </h2>
          <p className="text-lg sm:text-xl text-gray-800 mb-8">
            Join thousands of businesses that use Maestro to grow their revenue.
          </p>
          <Button
            size="lg"
            className="bg-gray-900 text-white hover:bg-gray-800 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 text-lg px-8 py-6 rounded-lg"
          >
            Get Started
          </Button>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
    </section>
  );
};

export default CTASection;