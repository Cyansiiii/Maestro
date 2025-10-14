import React, { useEffect, useRef, useState } from 'react';
import { features } from '../data/mockData';

const FeaturesSection = () => {
  return (
    <section id="features" className="py-16 sm:py-24 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-24">
          {features.map((feature, index) => (
            <FeatureItem key={feature.id} feature={feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

const FeatureItem = ({ feature, index }) => {
  const [isVisible, setIsVisible] = useState(false);
  const itemRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (itemRef.current) {
      observer.observe(itemRef.current);
    }

    return () => {
      if (itemRef.current) {
        observer.unobserve(itemRef.current);
      }
    };
  }, []);

  return (
    <div
      ref={itemRef}
      className={`grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center ${
        feature.reverse ? 'lg:grid-flow-dense' : ''
      }`}
    >
      {/* Image */}
      <div
        className={`transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-x-0' : `opacity-0 ${
            feature.reverse ? 'translate-x-8' : '-translate-x-8'
          }`
        } ${feature.reverse ? 'lg:col-start-2' : ''}`}
      >
        <div className="relative rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-shadow duration-300">
          <img
            src={feature.image}
            alt={feature.title}
            className="w-full h-auto hover:scale-105 transition-transform duration-500"
          />
        </div>
      </div>

      {/* Content */}
      <div
        className={`transition-all duration-1000 delay-200 ${
          isVisible ? 'opacity-100 translate-x-0' : `opacity-0 ${
            feature.reverse ? '-translate-x-8' : 'translate-x-8'
          }`
        } ${feature.reverse ? 'lg:col-start-1 lg:row-start-1' : ''}`}
      >
        <div className="inline-block px-4 py-2 bg-gradient-to-r from-green-100 to-green-50 rounded-full mb-4">
          <span className="text-sm font-semibold text-green-700">{feature.tag}</span>
        </div>
        <h3 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
          {feature.title}
        </h3>
        <p className="text-lg text-gray-600 leading-relaxed">{feature.description}</p>
      </div>
    </div>
  );
};

export default FeaturesSection;