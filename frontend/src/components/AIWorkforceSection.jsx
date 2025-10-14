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
      className="py-16 sm:py-24 bg-gradient-to-b from-gray-950 via-gray-900 to-gray-950 relative overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-600 rounded-full blur-3xl opacity-20"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-600 rounded-full blur-3xl opacity-20"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-blue-600 to-purple-600 rounded-full blur-3xl opacity-10"></div>
      </div>
      
      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: `linear-gradient(rgba(96, 165, 250, 0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(96, 165, 250, 0.2) 1px, transparent 1px)`,
        backgroundSize: '50px 50px'
      }}></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div
          className={`text-center mb-12 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full mb-4 shadow-lg shadow-purple-500/50">
            <Sparkles className="text-white" size={20} />
            <span className="text-sm font-semibold text-white">
              INTELLIGENT AUTOMATION
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Powered by an Autonomous AI Workforce
          </h2>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            See how our team of specialized AI agents turns your simple request into a
            comprehensive solution. Not just one AI, but an entire intelligent workforce
            collaborating in real-time.
          </p>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
          {/* Left Column - Workflow Cards */}
          <div
            className={`transition-all duration-1000 delay-200 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
            }`}
          >
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-8">
              How It Works: Your AI Team on Autopilot
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {workflowSteps.map((step, index) => (
                <AgentCard key={index} agent={step} index={index} />
              ))}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mt-8">
              <div className="text-center p-4 bg-gradient-to-br from-gray-900 to-gray-800 border border-blue-500/30 rounded-lg hover:border-blue-500 transition-colors duration-300">
                <div className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-green-400">10+</div>
                <div className="text-sm text-gray-400">AI Agents</div>
              </div>
              <div className="text-center p-4 bg-gradient-to-br from-gray-900 to-gray-800 border border-purple-500/30 rounded-lg hover:border-purple-500 transition-colors duration-300">
                <div className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">100%</div>
                <div className="text-sm text-gray-400">Automated</div>
              </div>
              <div className="text-center p-4 bg-gradient-to-br from-gray-900 to-gray-800 border border-green-500/30 rounded-lg hover:border-green-500 transition-colors duration-300">
                <div className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-400">24/7</div>
                <div className="text-sm text-gray-400">Available</div>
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
          <p className="text-lg text-gray-300 mb-4">
            Experience the power of autonomous AI collaboration
          </p>
          <button className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/50 hover:-translate-y-1 font-semibold relative group overflow-hidden">
            <span className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
            <Sparkles size={20} className="relative z-10" />
            <span className="relative z-10">See It In Action</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default AIWorkforceSection;
