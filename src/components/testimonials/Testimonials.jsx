import React, { useState } from 'react';
import { testimonials } from '../../data/mockData';
export default function Testimonials() {
  const [active, setActive] = useState(0);

  return (
    <section className="py-28 bg-[#090e1a]" id="testimonials">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <span className="text-green-400 text-xs font-bold uppercase tracking-[3px] block mb-2">Investor Feedback</span>
        <h2 className="text-4xl font-extrabold text-white tracking-tight mb-16">What Our Clients Say</h2>

        <div className="bg-[#111827] border border-gray-800/60 p-8 sm:p-14 rounded-[40px] shadow-2xl relative">
          <div className="text-green-400 text-5xl font-serif mb-6 leading-none">“</div>
          
          <p className="text-gray-200 text-lg sm:text-xl font-light italic leading-relaxed mb-8">
            {testimonials[active].review}
          </p>

          <div className="border-t border-gray-800/80 pt-6 inline-block mx-auto">
            <h3 className="font-bold text-lg text-white">{testimonials[active].name}</h3>
            <p className="text-green-400 text-xs uppercase tracking-widest font-semibold mt-1">{testimonials[active].role}</p>
          </div>

          {/* Interactive Navigation Dot Control Indicators */}
          <div className="flex justify-center gap-2 mt-10">
            {testimonials.map((_, idx) => (
              <button 
                key={idx}
                onClick={() => setActive(idx)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  active === idx ? 'w-6 bg-green-500' : 'w-2 bg-gray-700'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}