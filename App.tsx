
import React from 'react';
import Header from './components/Header';
import ChatWindow from './components/ChatWindow';
import ChatInput from './components/ChatInput';
import useChat from './hooks/useChat';

const App: React.FC = () => {
  const { messages, sendMessage, isLoading, error } = useChat();

  return (
    <div className="flex flex-col h-screen bg-slate-900 text-white font-sans">
      <Header />
      <ChatWindow messages={messages} />
      {error && <div className="text-red-500 text-center p-2 text-sm">{error}</div>}
      <ChatInput onSendMessage={sendMessage} isLoading={isLoading} />
    </div>
  );
};

export default App;
