// src/components/ChatInput.tsx
import React, { useState, useRef, useEffect } from "react";

interface ChatInputProps {
  onSend: (msg: string) => void;
  disabled?: boolean;
  placeholder?: string;
}

const ChatInput: React.FC<ChatInputProps> = ({
  onSend,
  disabled,
  placeholder = "Type your message..."
}) => {
  const [input, setInput] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSend = () => {
    if (input.trim() && !disabled) {
      onSend(input.trim());
      setInput("");
      // Reset textarea height
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey && !disabled) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInput(e.target.value);

    // Auto-resize textarea
    const textarea = e.target;
    textarea.style.height = 'auto';
    textarea.style.height = Math.min(textarea.scrollHeight, 120) + 'px';
  };

  // Focus textarea when component mounts
  useEffect(() => {
    if (textareaRef.current && !disabled) {
      textareaRef.current.focus();
    }
  }, [disabled]);

  return (
    <div className="relative">
      <div className={`flex items-end gap-3 p-3 rounded-xl border-2 transition-all duration-200 ${
        isFocused
          ? 'border-blue-500 bg-blue-50/50'
          : 'border-gray-200 bg-white hover:border-gray-300'
      }`}>
        <div className="flex-1 relative">
          <textarea
            ref={textareaRef}
            className="w-full resize-none border-none bg-transparent outline-none text-gray-900 placeholder-gray-400 disabled:opacity-50 disabled:cursor-not-allowed"
            value={input}
            onChange={handleInput}
            onKeyDown={handleKeyDown}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder={placeholder}
            disabled={disabled}
            rows={1}
            style={{
              minHeight: '24px',
              maxHeight: '120px',
            }}
          />

          {/* Character counter */}
          {input.length > 100 && (
            <div className="absolute -top-6 right-0 text-xs text-gray-400">
              {input.length}/500
            </div>
          )}
        </div>

        <button
          className={`p-2 rounded-lg transition-all duration-200 ${
            input.trim() && !disabled
              ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-md hover:shadow-lg'
              : 'bg-gray-100 text-gray-400 cursor-not-allowed'
          }`}
          onClick={handleSend}
          disabled={disabled || !input.trim()}
          title="Send message (Enter)"
        >
          <svg
            className={`w-5 h-5 transition-transform duration-200 ${
              input.trim() && !disabled ? 'hover:scale-110' : ''
            }`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
            />
          </svg>
        </button>
      </div>

      {/* Typing indicator */}
      {input.length > 0 && (
        <div className="absolute -bottom-6 left-3 text-xs text-gray-400 flex items-center gap-1">
          <span>Press Enter to send</span>
          <kbd className="px-1 py-0.5 bg-gray-100 rounded text-xs">↵</kbd>
        </div>
      )}
    </div>
  );
};

export default ChatInput;