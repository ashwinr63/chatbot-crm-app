// src/components/MessageBubble.tsx
import React from "react";

interface MessageBubbleProps {
  sender: "user" | "bot";
  text: string;
  timestamp?: string;
  id?: string;
}

const MessageBubble: React.FC<MessageBubbleProps> = ({ sender, text, timestamp }) => {
  const isUser = sender === "user";

  const formatTime = (timestamp?: string) => {
    if (timestamp) {
      return new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }
    return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-4`}>
      <div className={`max-w-[85%] ${isUser ? 'order-2' : 'order-1'}`}>
        {/* Avatar */}
        <div className={`flex items-end gap-2 ${isUser ? 'justify-end' : 'justify-start'}`}>
          {!isUser && (
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white text-sm font-semibold shadow-md">
              AI
            </div>
          )}

          <div className={`px-4 py-3 rounded-2xl shadow-sm transition-all duration-200 hover:shadow-md ${
            isUser
              ? "bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-br-md"
              : "bg-white text-gray-800 border border-gray-200 rounded-bl-md"
          }`}>
            <p className="text-sm leading-relaxed whitespace-pre-wrap">{text}</p>
            <div className={`text-xs mt-2 ${isUser ? 'text-blue-100' : 'text-gray-500'} flex items-center gap-1`}>
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {formatTime(timestamp)}
            </div>
          </div>

          {isUser && (
            <div className="w-8 h-8 bg-gradient-to-br from-gray-600 to-gray-700 rounded-full flex items-center justify-center text-white text-sm font-semibold shadow-md">
              You
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MessageBubble;