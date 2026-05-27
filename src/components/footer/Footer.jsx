import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-[#0f172a] border-t border-gray-800/50 pt-20 pb-10 text-slate-400 text-sm">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12">
        
        <div>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center text-white">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
              </svg>
            </div>
            <div>
              <h1 className="font-bold text-lg tracking-wider text-white">VALOR</h1>
              <p className="text-[9px] tracking-widest text-gray-500 uppercase font-bold">DUBAI</p>
            </div>
          </div>
          <p className="text-gray-500 mt-6 leading-relaxed font-light text-xs">
            Providing high-end accredited luxury real estate placements with discretion across sovereign residential corridors.
          </p>
        </div>

        <div>
          <h3 className="font-bold text-white uppercase tracking-widest text-xs mb-6">Quick Hub</h3>
          <ul className="space-y-3 text-slate-400 text-xs">
            <li><a href="#properties" className="hover:text-[#F97316] transition">Properties Portfolio</a></li>
            <li><a href="#agents" className="hover:text-[#F97316] transition">Certified Advisors</a></li>
            <li><a href="#about" className="hover:text-[#F97316] transition">Corporate Bio</a></li>
            <li><a href="#contact" className="hover:text-[#F97316] transition">Secure Channels</a></li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold text-white uppercase tracking-widest text-xs mb-6">Coordinates</h3>
          <ul className="space-y-3 text-slate-400 text-xs">
            <li>Palm Jumeirah Asset</li>
            <li>Downtown Dubai Luxury</li>
            <li>Dubai Hills Estate</li>
            <li>Jumeirah Bay Island</li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold text-white uppercase tracking-widest text-xs mb-6">Primary Office</h3>
          <p className="text-slate-400 text-xs leading-relaxed font-light">
            Al Khail Road, Dubai Hills Estate, Tower B, Level 24.<br />
            Direct Desk: +971 4 234 5678<br />
            <span className="text-[#F97316] font-medium block mt-2">inquiries@valordubai.com</span>
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 border-t border-gray-800/40 mt-16 pt-8 text-center text-gray-600 text-xs">
        &copy; {new Date().getFullYear()} VALOR DUBAI ADVISORY LLC. ALL RIGHTS RESERVED.
      </div>
    </footer>
  );
}