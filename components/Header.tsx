
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="p-4 border-b border-slate-700/50 shadow-md bg-slate-900/80 backdrop-blur-sm z-10 flex-shrink-0">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-xl font-semibold text-slate-200">Emily</h1>
        <p className="text-sm text-indigo-400">Tu Asistente Personal de IA</p>
      </div>
    </header>
  );
};

export default Header;