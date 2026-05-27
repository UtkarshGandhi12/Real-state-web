import React from 'react';
import Navbar from '../components/layout/Navbar';
import Hero from '../components/hero/Hero';
import Partners from '../components/partners/Partners';
import Stats from '../components/Stats';
import FeaturedProperties from '../components/FeaturedProperties';
import PropertyGrid from '../components/PropertyGrid';
import Services from '../components/services/Services';
import Developers from '../components/developers/Developers';
import Agents from '../components/Agents';
import Testimonials from '../components/testimonials/Testimonials';
import CTA from '../components/cta/CTA';
import Footer from '../components/footer/Footer';
import CookieBanner from '../components/common/CookieBanner';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] antialiased selection:bg-[#F97316] selection:text-white overflow-hidden">
      <Navbar />
      <Hero />
      <Partners />
      <Stats />
      <FeaturedProperties />
      <PropertyGrid />
      <Services />
      <Developers />
      <Agents />
      <Testimonials />
      <CTA />
      <Footer />
      <CookieBanner />
    </div>
  );
}