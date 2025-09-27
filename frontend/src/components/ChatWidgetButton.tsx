// src/components/ChatWidgetButton.tsx
import React, { useState } from "react";

interface ChatWidgetButtonProps {
  onClick: () => void;
}

const ChatWidgetButton: React.FC<ChatWidgetButtonProps> = ({ onClick }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-[9999]">
      {/* Animated pulse rings */}
      <div className="absolute inset-0 rounded-full bg-blue-400 animate-ping opacity-20"></div>
      <div className="absolute inset-0 rounded-full bg-blue-300 animate-pulse opacity-10"></div>

      <button
        className={`relative bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 hover:from-blue-700 hover:via-blue-800 hover:to-blue-900 text-white rounded-full shadow-2xl hover:shadow-3xl w-16 h-16 flex items-center justify-center text-2xl transition-all duration-300 transform hover:scale-110 active:scale-95 ${
          isHovered ? 'animate-pulse' : ''
        }`}
        onClick={onClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        title="Chat with CRM Assistant"
        aria-label="Open chat"
        type="button"
      >
        <div className="relative">
          {/* Chat icon with enhanced animation */}
          <svg
            className={`w-8 h-8 transition-all duration-300 ${isHovered ? 'scale-110 rotate-12' : ''}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
            />
          </svg>

          {/* Enhanced online indicator */}
          <div className="absolute -top-1 -right-1">
            <div className="w-4 h-4 bg-green-400 border-2 border-white rounded-full animate-pulse"></div>
            <div className="absolute inset-0 w-4 h-4 bg-green-300 rounded-full animate-ping opacity-75"></div>
          </div>
        </div>
      </button>

      {/* Enhanced tooltip */}
      {isHovered && (
        <div className="absolute bottom-full right-0 mb-3 px-4 py-2 bg-gray-900 text-white text-sm rounded-lg shadow-lg whitespace-nowrap">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <span>Chat with CRM Assistant</span>
          </div>
          <div className="absolute top-full right-6 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900"></div>
        </div>
      )}
    </div>
  );
};

export default ChatWidgetButton;