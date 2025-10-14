import React from 'react';

const AgentCard = ({ agent, index }) => {
  const IconComponent = agent.icon;
  
  return (
    <div
      className="agent-card-wrapper group"
      style={{ 
        animationDelay: `${index * 150}ms`,
        perspective: '1000px'
      }}
    >
      <div className="agent-card relative">
        {/* Glowing Border Effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-500 via-blue-500 to-green-400 rounded-2xl opacity-75 blur-sm group-hover:opacity-100 group-hover:blur-md transition-all duration-500"></div>
        
        {/* Main Card Content */}
        <div className="agent-card-inner relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-2xl overflow-hidden border-2 border-transparent">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-4 right-4 w-20 h-20 border-2 border-blue-400 rounded-lg rotate-12"></div>
            <div className="absolute bottom-8 left-4 w-16 h-16 border-2 border-purple-400 rounded-full"></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full blur-3xl"></div>
          </div>
          
          {/* Decorative Top Corner Cut */}
          <div className="absolute top-0 right-0 w-16 h-16">
            <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-br from-blue-500 to-purple-500 opacity-50 transform rotate-45 translate-x-8 -translate-y-8"></div>
          </div>
          
          {/* Icon/Avatar Section */}
          <div className="relative pt-8 pb-6 px-6">
            <div className="relative mx-auto w-24 h-24 mb-4">
              {/* Hexagonal Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-600 via-blue-600 to-green-500 rounded-2xl transform rotate-6 group-hover:rotate-12 transition-transform duration-500"></div>
              <div className="absolute inset-0.5 bg-gray-900 rounded-2xl transform rotate-6 group-hover:rotate-12 transition-transform duration-500"></div>
              
              {/* Icon Container */}
              <div className="relative w-full h-full flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300">
                <IconComponent className="text-blue-400 group-hover:text-green-400 transition-colors duration-300" size={40} />
              </div>
              
              {/* Floating Particles */}
              <div className="absolute -top-1 -right-1 w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
              <div className="absolute -bottom-1 -left-1 w-2 h-2 bg-purple-400 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
            </div>
            
            {/* Number Badge */}
            <div className="absolute top-6 right-6">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg blur-sm"></div>
                <div className="relative bg-gray-900 border-2 border-blue-500 rounded-lg px-3 py-1">
                  <span className="text-blue-400 font-bold text-sm">{agent.number}</span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Content Section */}
          <div className="relative px-6 pb-8">
            {/* Divider Line */}
            <div className="h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent mb-4"></div>
            
            {/* Title */}
            <h4 className="text-xl font-bold text-white mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-green-400 transition-all duration-300">
              {agent.title}
            </h4>
            
            {/* Description */}
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              {agent.description}
            </p>
            
            {/* Feature Tags */}
            <div className="flex flex-wrap gap-2">
              {agent.tags?.map((tag, idx) => (
                <span
                  key={idx}
                  className="px-2 py-1 bg-gray-800 border border-gray-700 rounded text-xs text-gray-400 hover:border-blue-500 hover:text-blue-400 transition-colors duration-200"
                >
                  {tag}
                </span>
              ))}
            </div>
            
            {/* Bottom Accent Line */}
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 via-blue-500 to-green-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
          </div>
          
          {/* Corner Accent */}
          <div className="absolute bottom-0 left-0 w-12 h-12">
            <div className="absolute bottom-0 left-0 w-full h-full border-l-2 border-b-2 border-blue-500 rounded-bl-lg"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AgentCard;
