
import React from 'react';
import type { Message } from '../types';
import LoadingDots from './LoadingDots';

const UserIcon: React.FC = () => (
  <svg
    className="w-8 h-8 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"
  >
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

const EmilyIcon: React.FC = () => (
  <svg
    className="w-8 h-8 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"
  >
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
  </svg>
);

const MessageComponent: React.FC<{ message: Message }> = ({ message }) => {
  const isUser = message.role === 'user';
  
  const bubbleClasses = isUser
    ? 'bg-slate-700 text-slate-100'
    : 'bg-slate-800 text-slate-300';
  const containerClasses = isUser ? 'justify-end' : 'justify-start';

  return (
    <div className={`flex items-start gap-3 my-4 ${containerClasses}`}>
      {!isUser && (
        <div className="flex-shrink-0 w-10 h-10 rounded-full bg-slate-700/60 flex items-center justify-center">
            <EmilyIcon />
        </div>
      )}
      <div
        className={`rounded-2xl p-4 max-w-lg lg:max-w-2xl whitespace-pre-wrap break-words shadow-md ${bubbleClasses}`}
      >
        {message.role === 'model' && message.content === '' ? (
          <LoadingDots />
        ) : (
          message.content
        )}
      </div>
       {isUser && (
        <div className="flex-shrink-0 w-10 h-10 rounded-full bg-slate-700/60 flex items-center justify-center">
            <UserIcon />
        </div>
      )}
    </div>
  );
};

export default MessageComponent;
