import React from 'react';

export default function SectionHeading({ subtitle, title, centered = false, dark = true }) {
  return (
    <div className={`mb-12 max-w-3xl ${centered ? 'text-center mx-auto' : 'text-left'}`}>
      {subtitle && (
        <span className="text-[#F97316] text-[10px] font-bold uppercase tracking-[4px] block mb-3">
          {subtitle}
        </span>
      )}
      <h2 className={`text-2xl sm:text-4xl font-serif font-light leading-tight ${dark ? 'text-[#0F172A]' : 'text-white'}`}>
        {title}
      </h2>
    </div>
  );
}