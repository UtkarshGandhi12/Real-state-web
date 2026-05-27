import React from 'react';

export default function Button({ children, variant = 'primary', className = '', ...props }) {
  const baseStyle = "font-sans uppercase tracking-widest text-[11px] font-bold py-3.5 px-6 transition-all duration-300 transform outline-none active:scale-95";
  
  const variants = {
    primary: "bg-[#0D2B5C] text-white hover:bg-[#F97316] hover:shadow-lg hover:shadow-orange-500/20",
    accent: "bg-[#F97316] text-white hover:bg-[#0D2B5C] hover:shadow-lg hover:shadow-blue-900/20",
    outline: "bg-transparent border border-[#0D2B5C] text-[#0D2B5C] hover:bg-[#0D2B5C] hover:text-white",
    ghost: "bg-transparent border border-white/30 text-white hover:bg-white hover:text-[#0F172A] backdrop-blur-md"
  };

  return (
    <button className={`${baseStyle} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}