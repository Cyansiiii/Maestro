import React, { useEffect, useState } from 'react';
import { Button } from './ui/button';
import { Star } from 'lucide-react';
import { partners, stats } from '../data/mockData';
import * as Icons from 'lucide-react';

const HeroSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section
      id="home"
      className="relative pt-24 sm:pt-32 pb-16 sm:pb-24 overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #E6FBF7 0%, #FFFFFF 100%)'
      }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Content */}
        <div
          className={`text-center max-w-4xl mx-auto mb-12 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Powerful CRM Solutions for Growing Businesses
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Manage your sales, marketing, and customer support all in one place with a
            simple, intuitive, and affordable CRM.
          </p>
          <Button
            size="lg"
            className="bg-gray-900 text-white hover:bg-gray-800 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 text-lg px-8 py-6 rounded-lg"
          >
            Get Started
          </Button>

          {/* Social Proof */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-8">
            {/* Partner Logos */}
            <div className="flex items-center gap-4 flex-wrap justify-center">
              {partners.map((partner, index) => {
                const IconComponent = Icons[partner.logo] || Icons.Circle;
                return (
                  <div
                    key={index}
                    className="flex items-center gap-2 text-gray-500 opacity-70 hover:opacity-100 transition-opacity"
                  >
                    {IconComponent && <IconComponent size={20} />}
                    <span className="text-sm font-medium">{partner.name}</span>
                  </div>
                );
              })}
            </div>

            {/* Rating */}
            <div className="flex items-center gap-2">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} fill="#FFC107" stroke="#FFC107" />
                ))}
              </div>
              <span className="text-gray-900 font-semibold">4.9</span>
            </div>
          </div>
        </div>

        {/* Dashboard Visual */}
        <div
          className={`relative max-w-5xl mx-auto transition-all duration-1000 delay-300 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-200 hover:shadow-3xl transition-shadow duration-300">
            <img
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&h=700&fit=crop"
              alt="Maestro CRM Dashboard"
              className="w-full h-auto"
            />
          </div>
        </div>

        {/* Stats */}
        <div
          className={`mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl mx-auto transition-all duration-1000 delay-500 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
                {stat.value}
              </div>
              <div className="text-gray-600 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;