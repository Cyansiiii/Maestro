import React, { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { Button } from './ui/button';

const ChatBubble = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Chat Modal */}
      {isOpen && (
        <div className="fixed bottom-24 right-4 sm:right-6 z-50 w-[90vw] sm:w-[400px] h-[600px] bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-200 animate-in slide-in-from-bottom-4 duration-300">
          {/* Modal Header */}
          <div className="bg-gradient-to-r from-purple-600 to-purple-500 p-4 flex items-center justify-between">
            <h3 className="text-white font-semibold text-lg">Chat with us</h3>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white hover:bg-white/20 p-1 rounded-lg transition-colors"
              aria-label="Close chat"
            >
              <X size={20} />
            </button>
          </div>

          {/* Chat iframe */}
          <iframe
            src="https://app.relevanceai.com/agents/f1db6c/465e7351-35a9-4371-8532-9c2164b6b616/b4c4b136-b8b3-49b6-a852-7d3aa618c978/embed-chat?hide_tool_steps=false&hide_file_uploads=false&hide_conversation_list=false&bubble_style=agent&primary_color=%23685FFF&bubble_icon=pd%2Fchat&input_placeholder_text=Type+your+message...&hide_logo=false&hide_description=false"
            width="100%"
            height="100%"
            frameBorder="0"
            allow="microphone"
            title="Maestro AI Assistant"
            className="w-full h-full"
          />
        </div>
      )}

      {/* Floating Chat Button */}
      <Button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-4 sm:right-6 z-50 w-14 h-14 rounded-full bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-700 hover:to-purple-600 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-110 p-0"
        aria-label="Open chat"
      >
        {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
      </Button>
    </>
  );
};

export default ChatBubble;