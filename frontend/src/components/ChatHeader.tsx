// src/components/ChatHeader.tsx
import React from "react";

interface ChatHeaderProps {
  onClose: () => void;
  onMinimize?: () => void;
  onMaximize?: () => void;
  isMaximized?: boolean;
}

const ChatHeader: React.FC<ChatHeaderProps> = ({
  onClose,
  onMinimize,
  onMaximize,
  isMaximized = false
}) => {
  return (
    <div className="flex justify-between items-center p-4 border-b bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-t-xl">
      <div className="flex items-center gap-3">
        <div className="relative">
          <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
          <div className="absolute inset-0 w-3 h-3 bg-green-300 rounded-full animate-ping opacity-75"></div>
        </div>
        <div>
          <h3 className="font-semibold text-lg">CRM Assistant</h3>
          <p className="text-xs text-blue-100">Online • Ready to help</p>
        </div>
      </div>

      <div className="flex items-center gap-1">
        {onMaximize && (
          <button
            onClick={onMaximize}
            className="hover:bg-blue-800 p-2 rounded-lg transition-colors"
            title={isMaximized ? "Restore" : "Maximize"}
          >
            {isMaximized ? (
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 9V4.5M9 9H4.5M9 9L3.5 3.5M15 9h4.5M15 9V4.5M15 9l5.5-5.5M9 15v4.5M9 15H4.5M9 15l-5.5 5.5M15 15h4.5M15 15v4.5m0-4.5l5.5 5.5" />
              </svg>
            ) : (
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
              </svg>
            )}
          </button>
        )}

        {onMinimize && (
          <button
            onClick={onMinimize}
            className="hover:bg-blue-800 p-2 rounded-lg transition-colors"
            title="Minimize"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
            </svg>
          </button>
        )}

        <button
          onClick={onClose}
          className="hover:bg-red-600 p-2 rounded-lg transition-colors"
          title="Close"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default ChatHeader;
