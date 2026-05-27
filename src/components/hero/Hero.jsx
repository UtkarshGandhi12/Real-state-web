import React, { useState } from 'react';
import Container from '../common/Container';
import Button from '../common/Button';

export default function Hero() {
  const [activeTab, setActiveTab] = useState('buy');

  return (
    <section className="relative w-full min-h-screen flex items-center justify-center pt-24 pb-16 bg-slate-900 overflow-hidden">
      {/* Background High-End Cinematic Image Loop Layer */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center transition-transform duration-[10000ms] scale-105" 
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1582407947304-fd86f028f716?auto=format&fit=crop&w=1920&q=80')` }}
      />
      <div className="absolute inset-0 z-10 bg-gradient-to-r from-[#0F172A]/90 via-[#0F172A]/70 to-[#0F172A]/40" />

      <Container className="relative z-20 text-center lg:text-left mt-10">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-7">
            <span className="inline-block bg-white/10 backdrop-blur-md text-[#F97316] font-sans text-[10px] font-bold uppercase tracking-[3px] py-1.5 px-4 mb-6 rounded-full border border-white/10">
              Sotheby's Structural Standard
            </span>
            <h1 className="text-4xl sm:text-6xl font-serif text-white font-light tracking-tight leading-[1.15] mb-6">
              Find your home <br />
              <span className="italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-[#F97316] via-orange-300 to-white">
                in Dubai.
              </span>
            </h1>
            <p className="text-white/70 max-w-xl text-sm sm:text-base leading-relaxed mb-10 font-light">
              Connect private capital with off-market penthouses, beachfront estates, and iconic architectural sanctuaries across sovereign corridors.
            </p>

            {/* STATS SECTION */}
            <div className="grid grid-cols-3 gap-4 border-t border-white/10 pt-8 max-w-md mx-auto lg:mx-0">
              <div>
                <div className="text-white font-serif text-2xl font-light">4,000+</div>
                <div className="text-white/40 text-[9px] uppercase tracking-widest font-bold mt-1">Listings Assets</div>
              </div>
              <div>
                <div className="text-white font-serif text-2xl font-light">400+</div>
                <div className="text-white/40 text-[9px] uppercase tracking-widest font-bold mt-1">Elite Advisors</div>
              </div>
              <div>
                <div className="text-white font-serif text-2xl font-light">80+</div>
                <div className="text-white/40 text-[9px] uppercase tracking-widest font-bold mt-1">Corridors Served</div>
              </div>
            </div>
          </div>

          {/* ULTRA-CLEAR HIGH-CONTRAST FLOATING SEARCH BOX */}
          <div className="lg:col-span-5 w-full">
            <div className="bg-white/95 backdrop-blur-2xl p-8 rounded-3xl border border-white/40 shadow-2xl shadow-slate-950/40 text-left">
              
              {/* TABS CONTROLS */}
              <div className="flex gap-4 mb-6 border-b border-slate-100 pb-3">
                {['buy', 'rent', 'off-plan'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`font-sans uppercase text-[11px] font-bold tracking-[2px] pb-2 transition-all duration-300 relative ${
                      activeTab === tab 
                        ? 'text-[#0D2B5C]' 
                        : 'text-slate-400 hover:text-slate-600'
                    }`}
                  >
                    {tab.replace('-', ' ')}
                    {activeTab === tab && (
                      <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#F97316] animate-fade-in" />
                    )}
                  </button>
                ))}
              </div>

              {/* CRYSTAL CLEAR SEARCH INPUTS */}
              <div className="space-y-5">
                
                {/* Location Input Field */}
                <div className="bg-white p-3 border border-slate-200 rounded-xl focus-within:border-[#0D2B5C] focus-within:ring-1 focus-within:ring-[#0D2B5C] transition-all duration-300 shadow-sm">
                  <label className="block text-[9px] font-bold text-[#0D2B5C]/60 uppercase tracking-widest">
                    Global Location Coordinate
                  </label>
                  <input 
                    type="text" 
                    placeholder="e.g. Palm Jumeirah, Downtown Dubai" 
                    className="bg-transparent text-sm text-[#0F172A] font-medium outline-none w-full mt-1 placeholder-slate-400"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {/* Beds Select Dropdown */}
                  <div className="bg-white p-3 border border-slate-200 rounded-xl focus-within:border-[#0D2B5C] focus-within:ring-1 focus-within:ring-[#0D2B5C] transition-all duration-300 shadow-sm relative">
                    <label className="block text-[9px] font-bold text-[#0D2B5C]/60 uppercase tracking-widest">
                      Bedrooms Scale
                    </label>
                    <select className="bg-transparent text-sm text-[#0F172A] font-medium outline-none w-full mt-1 cursor-pointer select-none appearance-none pr-4">
                      <option className="bg-white text-[#0F172A]">All Bedrooms</option>
                      <option className="bg-white text-[#0F172A]">1 - 2 Beds</option>
                      <option className="bg-white text-[#0F172A]">3 - 4 Beds</option>
                      <option className="bg-white text-[#0F172A]">5 - 7 Beds</option>
                      <option className="bg-white text-[#0F172A]">Penthouse Suite</option>
                    </select>
                    <div className="absolute right-3 bottom-4 text-slate-400 pointer-events-none text-xs">▼</div>
                  </div>

                  {/* Price Select Dropdown */}
                  <div className="bg-white p-3 border border-slate-200 rounded-xl focus-within:border-[#0D2B5C] focus-within:ring-1 focus-within:ring-[#0D2B5C] transition-all duration-300 shadow-sm relative">
                    <label className="block text-[9px] font-bold text-[#0D2B5C]/60 uppercase tracking-widest">
                      Budget Allocation
                    </label>
                    <select className="bg-transparent text-sm text-[#0F172A] font-medium outline-none w-full mt-1 cursor-pointer appearance-none pr-4">
                      <option className="bg-white text-[#0F172A]">Any Budget Scale</option>
                      <option className="bg-white text-[#0F172A]">AED 5M - 10M</option>
                      <option className="bg-white text-[#0F172A]">AED 10M - 25M</option>
                      <option className="bg-white text-[#0F172A]">AED 25M - 100M+</option>
                    </select>
                    <div className="absolute right-3 bottom-4 text-slate-400 pointer-events-none text-xs">▼</div>
                  </div>
                </div>

                {/* Submit Action Button */}
                <Button variant="accent" className="w-full py-4 rounded-xl font-bold text-xs tracking-[2px] transition-all duration-300 shadow-lg shadow-orange-500/20 mt-2">
                  Initialize Asset Query
                </Button>
              </div>

            </div>
          </div>

        </div>
      </Container>
    </section>
  );
}