import React, { useState, useEffect } from 'react';
import Container from '../common/Container';
import Button from '../common/Button';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = ["Buy", "Rent", "Projects", "Developers", "Services"];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-[#07111F]/85 backdrop-blur-2xl border-b border-white/10 shadow-2xl py-4'
          : 'bg-transparent py-6'
      }`}
    >
      <Container>
        <div className="flex items-center justify-between">
          
          {/* LUXURY LOGO */}
          <div className="flex items-center gap-3 cursor-pointer group">
            <div className="relative">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#F97316] to-[#FB923C] rotate-12 group-hover:rotate-0 transition-all duration-500 shadow-[0_0_30px_rgba(249,115,22,0.4)] flex items-center justify-center">
                <div className="w-4 h-4 rounded-full border-2 border-white"></div>
              </div>
            </div>

            <div className="leading-none">
              <h1 className="text-white text-xl font-black tracking-[4px]">
                VALOR
              </h1>

              <p className="text-[#F97316] text-[10px] uppercase tracking-[5px]">
                Dubai
              </p>
            </div>
          </div>

          {/* RIGHT ALIGNED MENU */}
          <div className="flex items-center ml-auto gap-6 lg:gap-10">
            
            {/* NAV LINKS */}
            <div className="flex items-center gap-5 sm:gap-7 lg:gap-10">
              {navLinks.map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className="relative text-white/85 hover:text-white text-[10px] sm:text-[11px] uppercase tracking-[2px] font-semibold transition-all duration-300 group"
                >
                  {link}

                  <span className="absolute left-0 -bottom-2 h-[2px] w-0 bg-gradient-to-r from-[#F97316] to-[#FB923C] transition-all duration-300 group-hover:w-full"></span>
                </a>
              ))}
            </div>

            {/* LOGIN */}
            <button className="hidden sm:block text-white/80 hover:text-white text-[11px] uppercase tracking-[3px] font-semibold transition-all duration-300">
              Login
            </button>

            {/* CTA BUTTON */}
            <Button className="rounded-2xl bg-gradient-to-r from-[#F97316] to-[#FB923C] hover:scale-105 transition-all duration-300 px-5 py-3 text-white text-[10px] uppercase tracking-[2px] font-bold shadow-[0_10px_30px_rgba(249,115,22,0.35)]">
              List Property
            </Button>
          </div>
        </div>
      </Container>
    </nav>
  );
}