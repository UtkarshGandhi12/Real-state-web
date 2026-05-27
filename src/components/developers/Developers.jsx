import React from 'react';
import Container from '../common/Container';
import SectionHeading from '../common/SectionHeading';
import { DEVELOPERS } from '../../data/mockData';

export default function Developers() {
  return (
    <section className="bg-[#0F172A] py-24" id="developers">
      <Container>
        <SectionHeading 
          subtitle="Master Plan Builders"
          title="Sovereign Architectural Developers Showcase"
          dark={false}
          centered={true}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {DEVELOPERS.map((dev) => (
            <div 
              key={dev.id} 
              className="relative h-80 rounded-2xl overflow-hidden group cursor-pointer border border-white/5"
            >
              {/* Image Layer Background */}
              <img 
                src={dev.image} 
                alt={dev.name} 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/10 transition-opacity duration-300" />

              {/* Upper Brand Badge Floating Logo */}
              <div className="absolute top-6 left-6 bg-white/10 backdrop-blur-md px-4 py-2 border border-white/20 rounded-md">
                <span className="text-white font-serif tracking-[4px] font-bold text-xs">{dev.name}</span>
              </div>

              {/* Lower Descriptive Details Panel */}
              <div className="absolute bottom-0 left-0 w-full p-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <p className="text-white/70 text-xs font-sans mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {dev.desc}
                </p>
                <span className="text-[#F97316] font-sans font-bold text-[10px] uppercase tracking-widest block">
                  View Iconic Projects →
                </span>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}