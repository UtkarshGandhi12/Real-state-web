import React from 'react';
import Container from './common/Container';

export default function Stats() {
  const stats = [
    ["AED 45B+", "Total Sales Volume"],
    ["12,000+", "Premium Units Handed Over"],
    ["25+ Years", "Combined Industry Expertise"],
    ["99.4%", "Discreet Capital Retention"],
  ];

  return (
    <section className="py-16 bg-[#0D2B5C] text-white border-y border-white/10 relative z-20">
      <Container>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 text-center">
          {stats.map((item, i) => (
            <div key={i} className="group">
              <h2 className="text-3xl sm:text-5xl font-serif font-bold text-[#F97316] tracking-tight transition-transform duration-300 group-hover:scale-105">
                {item[0]}
              </h2>
              <p className="text-white/70 mt-2 text-[10px] sm:text-xs uppercase tracking-[2px] font-medium font-sans">
                {item[1]}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}