// src/components/ChatWindow.tsx
import React, { useState, useRef, useEffect } from "react";
import { useChat } from "../contexts/ChatContext";
import ChatInput from "./ChatInput";
import ChatHeader from "./ChatHeader";
import MessageList from "./MessageList";
import { sendMessageToBackend } from "../api/chatApi";

interface ChatWindowProps {
  onClose: () => void;
  onMinimize?: () => void;
  isMinimized?: boolean;
}

const ChatWindow: React.FC<ChatWindowProps> = ({
  onClose,
  onMinimize,
  isMinimized = false
}) => {
  const { messages, loading, conversationId, setMessages, setLoading } = useChat();
  const [dimensions, setDimensions] = useState({ width: 380, height: 600 });
  const [position, setPosition] = useState({ x: window.innerWidth - 400, y: 100 });
  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [isMaximized, setIsMaximized] = useState(false);
  const windowRef = useRef<HTMLDivElement>(null);

  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      setIsDragging(true);
      setDragStart({
        x: e.clientX - position.x,
        y: e.clientY - position.y,
      });
    }
  };

  const handleResizeMouseDown = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsResizing(true);
    setDragStart({
      x: e.clientX - dimensions.width,
      y: e.clientY - dimensions.height,
    });
  };

  const toggleMaximize = () => {
    if (isMaximized) {
      setDimensions({ width: 380, height: 600 });
      setPosition({ x: window.innerWidth - 400, y: 100 });
    } else {
      setDimensions({ width: 800, height: 700 });
      setPosition({ x: window.innerWidth / 2 - 400, y: 50 });
    }
    setIsMaximized(!isMaximized);
  };

  const handleSend = async (msg: string) => {
    const userMessage = {
      id: Date.now().toString(),
      sender: "user" as const,
      text: msg,
      timestamp: new Date().toISOString()
    };

    setMessages(prev => [...prev, userMessage]);
    setLoading(true);

    try {
      const res = await sendMessageToBackend(msg, conversationId);
      const botMessage = {
        id: (Date.now() + 1).toString(),
        sender: "bot" as const,
        text: res.reply,
        timestamp: new Date().toISOString(),
        suggestedActions: res.suggestedActions
      };

      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      const errorMessage = {
        id: (Date.now() + 2).toString(),
        sender: "bot" as const,
        text: "Sorry, I couldn't reach the server. Please try again.",
        timestamp: new Date().toISOString()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isDragging) {
        const newX = e.clientX - dragStart.x;
        const newY = e.clientY - dragStart.y;

        // Keep window within bounds
        const maxX = window.innerWidth - dimensions.width;
        const maxY = window.innerHeight - dimensions.height;

        setPosition({
          x: Math.max(0, Math.min(newX, maxX)),
          y: Math.max(0, Math.min(newY, maxY)),
        });
      } else if (isResizing) {
        setDimensions({
          width: Math.max(300, Math.min(800, e.clientX - dragStart.x)),
          height: Math.max(400, Math.min(800, e.clientY - dragStart.y)),
        });
      }
    };

    const handleMouseUp = () => {
      setIsDragging(false);
      setIsResizing(false);
    };

    if (isDragging || isResizing) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      document.body.style.cursor = isDragging ? 'grabbing' : 'se-resize';
      document.body.style.userSelect = 'none';

      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
        document.body.style.cursor = '';
        document.body.style.userSelect = '';
      };
    }
  }, [isDragging, isResizing, dragStart, dimensions]);

  if (isMinimized) {
    return (
      <div
        className="fixed bottom-4 right-4 z-50 bg-blue-600 text-white rounded-full w-16 h-16 flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer"
        onClick={onMinimize}
      >
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
        {messages.length > 0 && (
          <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-xs rounded-full flex items-center justify-center">
            {messages.length}
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      ref={windowRef}
      className={`fixed z-50 bg-white rounded-xl shadow-2xl flex flex-col border border-gray-200 transition-all duration-300 ${
        isMaximized ? 'rounded-none shadow-none' : ''
      }`}
      style={{
        width: dimensions.width,
        height: dimensions.height,
        left: position.x,
        top: position.y,
        cursor: isDragging ? 'grabbing' : 'default',
        transform: isDragging ? 'scale(1.02)' : 'scale(1)',
      }}
      onMouseDown={handleMouseDown}
    >
      <ChatHeader
        onClose={onClose}
        onMinimize={onMinimize}
        onMaximize={toggleMaximize}
        isMaximized={isMaximized}
      />

      <MessageList
        messages={messages}
        loading={loading}
      />

      <div className="p-4 border-t bg-white rounded-b-xl">
        <ChatInput onSend={handleSend} disabled={loading} />
      </div>

      {/* Resize Handle */}
      <div
        className="absolute bottom-0 right-0 w-4 h-4 cursor-se-resize bg-gray-300 hover:bg-gray-400 transition-colors opacity-0 hover:opacity-100"
        onMouseDown={handleResizeMouseDown}
        style={{
          clipPath: 'polygon(100% 0%, 0% 100%, 100% 100%)',
        }}
      />
    </div>
  );
};

export default ChatWindow;