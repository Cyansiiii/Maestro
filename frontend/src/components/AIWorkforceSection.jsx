import React, { useEffect, useRef, useState } from 'react';
import { Zap, Network, Users, Sparkles, Brain, Database, Cpu, Rocket } from 'lucide-react';
import AgentCard from './AgentCard';

const AIWorkforceSection = () => {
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

  const workflowSteps = [
    {
      icon: Brain,
      number: '01',
      title: 'Orchestration',
      description: 'Maestro, our AI manager, analyzes your goal and coordinates the entire workflow with precision.',
      tags: ['Strategy', 'Planning', 'Coordination']
    },
    {
      icon: Network,
      number: '02',
      title: 'Analysis & Ideation',
      description: 'Specialist agents perform deep analysis and brainstorming in parallel, generating innovative solutions.',
      tags: ['Research', 'Innovation', 'Insights']
    },
    {
      icon: Cpu,
      number: '03',
      title: 'Content Generation',
      description: 'Your content is crafted, refined, and repurposed for multiple platforms with AI precision.',
      tags: ['Creation', 'Optimization', 'Quality']
    },
    {
      icon: Rocket,
      number: '04',
      title: 'Final Delivery',
      description: 'All assets are compiled, validated, and delivered ready for immediate deployment.',
      tags: ['Deploy', 'Scale', 'Monitor']
    }
  ];

  return (
    <section
      ref={sectionRef}
      className="py-16 sm:py-24 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-72 h-72 bg-green-400 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-400 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div
          className={`text-center mb-12 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-100 to-blue-100 rounded-full mb-4">
            <Sparkles className="text-purple-600" size={20} />
            <span className="text-sm font-semibold text-purple-700">
              INTELLIGENT AUTOMATION
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Powered by an Autonomous AI Workforce
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            See how our team of specialized AI agents turns your simple request into a
            comprehensive solution. Not just one AI, but an entire intelligent workforce
            collaborating in real-time.
          </p>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
          {/* Left Column - Workflow Steps */}
          <div
            className={`space-y-6 transition-all duration-1000 delay-200 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
            }`}
          >
            <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8">
              How It Works: Your AI Team on Autopilot
            </h3>
            
            {workflowSteps.map((step, index) => {
              const IconComponent = step.icon;
              return (
                <div
                  key={index}
                  className="flex gap-4 p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100"
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-gradient-to-br from-green-100 to-green-50 rounded-lg flex items-center justify-center">
                      <IconComponent className="text-green-600" size={24} />
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="inline-flex items-center justify-center w-6 h-6 bg-gray-900 text-white text-xs font-bold rounded-full">
                        {step.number}
                      </span>
                      <h4 className="text-lg font-semibold text-gray-900">
                        {step.title}
                      </h4>
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-6">
              <div className="text-center p-4 bg-gradient-to-br from-green-50 to-white rounded-lg">
                <div className="text-2xl font-bold text-gray-900">10+</div>
                <div className="text-sm text-gray-600">AI Agents</div>
              </div>
              <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-white rounded-lg">
                <div className="text-2xl font-bold text-gray-900">100%</div>
                <div className="text-sm text-gray-600">Automated</div>
              </div>
              <div className="text-center p-4 bg-gradient-to-br from-purple-50 to-white rounded-lg">
                <div className="text-2xl font-bold text-gray-900">24/7</div>
                <div className="text-sm text-gray-600">Available</div>
              </div>
            </div>
          </div>

          {/* Right Column - AI Workflow Diagram */}
          <div
            className={`transition-all duration-1000 delay-400 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
            }`}
          >
            <div className="relative group">
              {/* Glow Effect */}
              <div className="absolute -inset-4 bg-gradient-to-r from-green-400 via-blue-400 to-purple-400 rounded-2xl opacity-20 blur-2xl group-hover:opacity-30 transition-opacity duration-500"></div>
              
              {/* Diagram Container */}
              <div className="relative bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-200 hover:shadow-3xl transition-all duration-500 p-6">
                <img
                  src="https://customer-assets.emergentagent.com/job_custom-crm-site/artifacts/ewjvk6u8_Screenshot%202025-10-11%20at%206.58.47%E2%80%AFPM.jpeg"
                  alt="AI Workforce Automation Diagram showing agent collaboration flow"
                  className="w-full h-auto rounded-lg"
                  loading="lazy"
                />
                
                {/* Overlay Badge */}
                <div className="absolute top-8 right-8 bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
                  Live Workflow
                </div>
              </div>

              {/* Caption */}
              <p className="text-center text-sm text-gray-500 mt-4 italic">
                Real-time coordination between specialized AI agents
              </p>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div
          className={`text-center mt-16 transition-all duration-1000 delay-600 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <p className="text-lg text-gray-700 mb-4">
            Experience the power of autonomous AI collaboration
          </p>
          <button className="inline-flex items-center gap-2 px-6 py-3 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 font-semibold">
            <Sparkles size={20} />
            See It In Action
          </button>
        </div>
      </div>
    </section>
  );
};

export default AIWorkforceSection;
