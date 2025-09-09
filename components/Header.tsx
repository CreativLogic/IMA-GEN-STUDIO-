
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="text-center mb-8">
      <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-indigo-600">
        Ima-Gen Studio
      </h1>
      <p className="mt-2 text-lg text-gray-400 max-w-2xl mx-auto">
        Craft stunning visuals with AI. Enter a prompt to generate an image, then click it to refine your creation.
      </p>
    </header>
  );
};

export default Header;
