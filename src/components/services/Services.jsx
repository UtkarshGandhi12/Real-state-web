import React from 'react';
import Container from '../common/Container';
import SectionHeading from '../common/SectionHeading';

export default function Services() {
  const serviceCards = [
    { title: "Connect with a Specialist", desc: "Access certified advisors trained in sovereign asset allocations and regulatory structuring filters." },
    { title: "List Your Property", desc: "Display your real estate assets directly to an exclusive network of global high-net-worth investors." },
    { title: "Download Market Report", desc: "Receive analytical real estate trends detailing off-plan price indices across prime coordinates." },
    { title: "Explore Virtual Portfolio", desc: "Immerse yourself into off-market locations via ultra-secure, encrypted remote digital walkthroughs." }
  ];

  return (
    <section className="bg-[#F8FAFC] py-24" id="services">
      <Container>
        <SectionHeading 
          subtitle="Tailored Advisory Services"
          title="Dubai real estate solutions focused around exceptional global customer service."
          centered={false}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {serviceCards.map((card, idx) => (
            <div 
              key={idx} 
              className="bg-white border border-slate-100 p-8 rounded-2xl hover:-translate-y-2 hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-300 flex flex-col justify-between group cursor-pointer"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-[#0D2B5C]/5 flex items-center justify-center text-[#0D2B5C] mb-6 group-hover:bg-[#F97316] group-hover:text-white transition-colors duration-300">
                  <span className="text-xs font-bold">0{idx + 1}</span>
                </div>
                <h3 className="font-serif text-lg font-bold text-[#0F172A] mb-3 group-hover:text-[#0D2B5C]">
                  {card.title}
                </h3>
                <p className="text-slate-500 font-sans text-xs leading-relaxed">
                  {card.desc}
                </p>
              </div>
              <div className="mt-8 flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold text-[#0D2B5C] group-hover:text-[#F97316]">
                <span>Execute Framework</span>
                <span className="transform group-hover:translate-x-1 transition-transform">→</span>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}