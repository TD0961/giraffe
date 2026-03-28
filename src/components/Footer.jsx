import React from 'react';

export const Footer = () => {
  return (
    <footer className="relative py-12 bg-background border-t border-white/5 overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        <p className="text-sm font-medium text-gray-500 tracking-[0.2em] uppercase">
          © {new Date().getFullYear()} Giraffe Creative Agency. All Rights Reserved.
        </p>
      </div>

    </footer>
  );
};
