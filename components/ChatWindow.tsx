
import React, { useEffect, useRef } from 'react';
import type { Message } from '../types';
import MessageComponent from './Message';

interface ChatWindowProps {
  messages: Message[];
}

const ChatWindow: React.FC<ChatWindowProps> = ({ messages }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <main ref={scrollRef} className="flex-1 overflow-y-auto p-4 md:p-6">
      <div className="max-w-3xl mx-auto w-full">
        {messages.map((msg, index) => (
          <MessageComponent key={index} message={msg} />
        ))}
        <div className="h-4"></div>
      </div>
    </main>
  );
};

export default ChatWindow;
