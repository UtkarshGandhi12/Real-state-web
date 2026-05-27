import React, { useState, useEffect } from 'react';

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('luxury_cookie_consent');
    if (!consent) {
      const timer = setTimeout(() => setVisible(true), 3000);
      return () => clearTimeout(timer);
    }
  }, []);

  const acceptConsent = () => {
    localStorage.setItem('luxury_cookie_consent', 'true');
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-6 left-6 right-6 md:left-auto md:max-w-md bg-[#0F172A]/95 backdrop-blur-xl text-white border border-white/10 p-5 rounded-2xl shadow-2xl z-50 flex flex-col sm:flex-row items-center gap-4 animate-fade-in">
      <div className="text-xs font-sans text-white/80 leading-relaxed text-center sm:text-left">
        We integrate tracking analytics to architect a seamless premium browsing framework. By continuing, you verify compliance with our encrypted{' '}
        <a href="#" className="text-[#F97316] underline hover:text-white transition">Cookie Allocation Architecture</a>.
      </div>
      <button 
        onClick={acceptConsent}
        className="w-full sm:w-auto bg-gradient-to-r from-[#F97316] to-orange-600 hover:brightness-110 text-white text-[10px] uppercase tracking-widest font-bold py-2.5 px-5 rounded-xl transition duration-300 shrink-0 shadow-lg shadow-orange-500/10"
      >
        Accept Architecture
      </button>
    </div>
  );
}