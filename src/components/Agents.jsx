import React from 'react';
import Container from './common/Container';
import SectionHeading from './common/SectionHeading';
import { agents } from '../data/mockData';

export default function Agents() {
  return (
    <section className="py-24 bg-white border-t border-slate-100" id="agents">
      <Container>
        <SectionHeading 
          subtitle="Expert Consultation"
          title="Meet Our Senior Strategic Advisors"
          centered={true}
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mt-12">
          {agents.map((agent) => (
            <div key={agent.id} className="bg-[#F8FAFC] border border-slate-100 p-6 rounded-[24px] text-center shadow-sm max-w-xs mx-auto hover:-translate-y-1 hover:shadow-xl transition-all duration-300 group">
              
              {/* FIXED: OPTIMIZED PREMIUM SIZE (w-20 h-20) */}
              <div className="relative w-20 h-20 mx-auto rounded-full overflow-hidden p-1 bg-[#0D2B5C] shadow-md group-hover:bg-[#F97316] transition-colors duration-300">
                <img
                  src={agent.image}
                  alt={agent.name}
                  className="w-full h-full rounded-full object-cover bg-white"
                />
              </div>

              <h3 className="text-2xl font-serif font-bold mt-4 text-[#0F172A] group-hover:text-[#0D2B5C] transition-colors">
                {agent.name}
              </h3>
              <p className="text-[#F97316] font-sans text-[10px] uppercase tracking-widest font-bold mt-1">
                {agent.role}
              </p>
              <p className="text-slate-500 text-xs font-sans mt-3 px-4 py-2 bg-white rounded-xl inline-block border border-slate-100 font-medium">
                {agent.sales}
              </p>

              <div className="flex justify-center gap-3 mt-6 w-full">
                <button className="flex-1 bg-[#0D2B5C] text-white text-[10px] font-bold uppercase tracking-widest py-3 rounded-xl hover:bg-[#F97316] hover:shadow-lg transition-all duration-300 active:scale-95">
                  Call
                </button>
                <button className="flex-1 bg-transparent border border-slate-200 text-[#0F172A] text-[10px] font-bold uppercase tracking-widest py-3 rounded-xl hover:bg-slate-100 transition-all duration-300 active:scale-95">
                  Email
                </button>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}