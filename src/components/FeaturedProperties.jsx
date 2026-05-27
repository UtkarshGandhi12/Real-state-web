import React, { useState } from "react";
import Container from "./common/Container";
import SectionHeading from "./common/SectionHeading";
import { featuredProperties } from "../data/mockData";

export default function FeaturedProperties() {
  const [slideIndexes, setSlideIndexes] = useState(
    featuredProperties.reduce((acc, curr) => ({ ...acc, [curr.id]: 0 }), {})
  );

  const triggerNextSlide = (e, cardId, totalImages) => {
    e.stopPropagation();
    setSlideIndexes(prev => ({ ...prev, [cardId]: (prev[cardId] + 1) % totalImages }));
  };

  const triggerPrevSlide = (e, cardId, totalImages) => {
    e.stopPropagation();
    setSlideIndexes(prev => ({ ...prev, [cardId]: (prev[cardId] - 1 + totalImages) % totalImages }));
  };

  return (
    <section className="py-24 bg-white" id="properties">
      <Container>
        <SectionHeading 
          subtitle="Exclusive Portfolios"
          title="Premium Multi-Angle Architectural Showcase"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-6">
          {featuredProperties.map((property) => {
            const currentActiveIndex = slideIndexes[property.id] || 0;
            const imagesList = property.images || [];

            return (
              <div key={property.id} className="bg-[#F8FAFC] rounded-[32px] overflow-hidden border border-slate-100 shadow-sm group hover:shadow-2xl transition duration-500 flex flex-col">
                <div className="relative aspect-[16/10] w-full bg-slate-900 overflow-hidden">
                  <img
                    src={imagesList[currentActiveIndex]}
                    alt={property.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-102"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />

                  {imagesList.length > 1 && (
                    <>
                      <button
                        onClick={(e) => triggerPrevSlide(e, property.id, imagesList.length)}
                        className="absolute left-6 top-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-white/95 text-[#0F172A] flex items-center justify-center shadow-xl hover:bg-[#F97316] hover:text-white opacity-80 group-hover:opacity-100 border border-white/20 z-10 font-bold text-3xl transition-all"
                      >
                        ‹
                      </button>
                      <button
                        onClick={(e) => triggerNextSlide(e, property.id, imagesList.length)}
                        className="absolute right-6 top-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-white/95 text-[#0F172A] flex items-center justify-center shadow-xl hover:bg-[#F97316] hover:text-white opacity-80 group-hover:opacity-100 border border-white/20 z-10 font-bold text-3xl transition-all"
                      >
                        ›
                      </button>
                    </>
                  )}

                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
                    {imagesList.map((_, idx) => (
                      <span key={idx} className={`h-1.5 rounded-full transition-all duration-300 ${currentActiveIndex === idx ? "w-6 bg-[#F97316]" : "w-1.5 bg-white/60"}`} />
                    ))}
                  </div>

                  <div className="absolute top-5 left-5">
                    <span className="text-[9px] font-sans font-bold uppercase tracking-widest bg-[#0D2B5C] text-white px-3 py-1.5 rounded-xl">
                      {property.badge}
                    </span>
                  </div>
                </div>

                <div className="p-8 flex-grow flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-2xl font-serif font-bold text-[#0F172A] group-hover:text-[#0D2B5C] transition-colors">
                        {property.title}
                      </h3>
                      <span className="text-xl font-serif text-[#0D2B5C] font-bold ml-4 shrink-0">{property.price}</span>
                    </div>
                    <p className="text-slate-400 text-xs font-sans">📍 {property.location}</p>
                  </div>

                  <div className="flex gap-4 mt-6 pt-4 border-t border-slate-200/60 text-slate-500 font-sans text-xs">
                    <span className="bg-white border border-slate-100 px-3 py-1.5 rounded-xl font-bold text-[#0F172A]">{property.beds} Beds</span>
                    <span className="bg-white border border-slate-100 px-3 py-1.5 rounded-xl font-bold text-[#0F172A]">{property.baths} Baths</span>
                    <span className="bg-white border border-slate-100 px-3 py-1.5 rounded-xl font-bold text-[#0F172A]">{property.sqft} Sqft</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}