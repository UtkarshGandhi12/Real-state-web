import React from 'react';

export default function CTA() {
  return (
    <section className="py-24 px-6 bg-[#020817]">
      <div className="max-w-7xl mx-auto bg-gradient-to-br from-green-600 to-emerald-700 rounded-[40px] p-10 md:p-20 text-center shadow-2xl shadow-green-900/10 relative overflow-hidden">
        
        {/* Subtle Decorative Background Mesh */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]"></div>

        <div className="relative z-10 max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-extrabold leading-tight text-white tracking-tight">
            Ready to Discover Your Next Asset Allocation?
          </h2>

          <p className="text-white/80 text-lg mt-6 font-light leading-relaxed">
            Our global advisory framework is online. Connect with our primary partner desk today to verify off-market options.
          </p>

          <div className="flex justify-center gap-4 mt-10 flex-wrap">
            <button className="bg-white text-slate-900 font-bold text-xs uppercase tracking-widest px-8 py-4 rounded-xl shadow-xl hover:bg-slate-100 active:scale-95 transition">
              Browse Portfolio
            </button>
            <button className="border border-white/40 text-white font-bold text-xs uppercase tracking-widest px-8 py-4 rounded-xl hover:bg-white/10 active:scale-95 transition backdrop-blur-md">
              Contact Desk
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}