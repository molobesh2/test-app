
import React from 'react';

const Header: React.FC = () => (
  <header className="text-center">
    <h1 className="text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-500">
      Dark Fantasy Art Generator
    </h1>
    <p className="mt-2 text-lg text-slate-400">
      Powered by Google Imagen 3
    </p>
  </header>
);

export default Header;
