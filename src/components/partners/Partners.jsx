import React from 'react';
import Container from '../common/Container';

export default function Partners() {
  const developers = ["EMAAR", "DAMAC", "SOBHA", "NAKHEEL", "BINGHATTI", "ELLINGTON", "OMNIYAT"];
  
  return (
    <section className="bg-white border-b border-slate-100 py-10 overflow-hidden">
      <Container>
        <p className="text-center text-[#0F172A]/40 text-[10px] uppercase font-bold tracking-[3px] mb-8">
          Partnered with Dubai's sovereign developers
        </p>
        
        {/* Infinite Scrolling Ticker Frame */}
        <div className="relative flex items-center overflow-x-hidden w-full">
          <div className="animate-infinite-scroll flex items-center gap-16">
            {/* Double mapped array for completely seamless wrap ticker animation loop */}
            {[...developers, ...developers].map((dev, index) => (
              <span 
                key={index} 
                className="font-serif text-slate-300 text-2xl sm:text-3xl font-bold tracking-[6px] uppercase hover:text-[#0D2B5C] hover:scale-105 transition-all duration-300 cursor-pointer select-none"
              >
                {dev}
              </span>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}