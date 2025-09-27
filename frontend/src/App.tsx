// src/App.tsx
import React from "react";
import { ChatProvider } from "./contexts/ChatContext";
import Dashboard from "./components/Dashboard";
import ChatWidgetButton from "./components/ChatWidgetButton";
import ChatWindow from "./components/ChatWindow";
import { useChat } from "./contexts/ChatContext";

const ChatApp: React.FC = () => {
  const {
    chatOpen,
    setChatOpen,
    isMinimized,
    setIsMinimized
  } = useChat();

  const handleMinimize = () => {
    setIsMinimized(!isMinimized);
    if (!isMinimized) {
      setChatOpen(false);
    } else {
      setChatOpen(true);
    }
  };

  return (
    <>
      {chatOpen && (
        <ChatWindow
          onClose={() => setChatOpen(false)}
          onMinimize={handleMinimize}
          isMinimized={isMinimized}
        />
      )}
      <ChatWidgetButton onClick={() => setChatOpen(true)} />
    </>
  );
};

function App() {
  return (
    <ChatProvider>
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50">
        <Dashboard />
        <ChatApp />
      </div>
    </ChatProvider>
  );
}

export default App;