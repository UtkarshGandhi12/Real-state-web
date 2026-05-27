import React, { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  BedDouble,
  Bath,
  Maximize,
  MapPin,
  Heart
} from 'lucide-react';

import Container from '../common/Container';
import SectionHeading from '../common/SectionHeading';
import Button from '../common/Button';
import { featuredProperties } from '../../data/mockData';

export default function Properties() {
  const [favorites, setFavorites] = useState([]);

  const [carouselIndexes, setCarouselIndexes] = useState(
    featuredProperties.reduce(
      (acc, current) => ({
        ...acc,
        [current.id]: 0
      }),
      {}
    )
  );

  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );
  };

  const handleNextImage = (e, propertyId, maxImages) => {
    e.stopPropagation();

    setCarouselIndexes((prev) => ({
      ...prev,
      [propertyId]: (prev[propertyId] + 1) % maxImages
    }));
  };

  const handlePrevImage = (e, propertyId, maxImages) => {
    e.stopPropagation();

    setCarouselIndexes((prev) => ({
      ...prev,
      [propertyId]:
        (prev[propertyId] - 1 + maxImages) % maxImages
    }));
  };

  return (
    <section
      className="bg-gradient-to-b from-slate-50 to-white py-24 overflow-hidden"
      id="buy"
    >
      <Container>
        {/* HEADER */}
        <div className="flex flex-col xl:flex-row justify-between items-start xl:items-end gap-6 mb-16">
          <div className="max-w-3xl">
            <SectionHeading
              subtitle="Curated Investment Havens"
              title="Premium Architectural Properties"
            />

            <p className="text-slate-500 mt-5 text-base leading-relaxed">
              Discover ultra-luxury residences crafted with
              breathtaking architecture, elite amenities,
              and world-class interiors designed for modern
              luxury living.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Button
              variant="outline"
              className="py-3 px-6 rounded-2xl text-[11px] font-bold tracking-[2px] bg-white border border-slate-200 hover:bg-[#F97316] hover:border-[#F97316] hover:text-white transition-all duration-300"
            >
              Luxury Villas
            </Button>

            <Button
              variant="outline"
              className="py-3 px-6 rounded-2xl text-[11px] font-bold tracking-[2px] bg-white border border-slate-200 hover:bg-[#F97316] hover:border-[#F97316] hover:text-white transition-all duration-300"
            >
              Premium Apartments
            </Button>
          </div>
        </div>

        {/* GRID */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 xl:gap-10 w-full">
          {featuredProperties.map((property) => {
            const currentImgIndex =
              carouselIndexes[property.id] || 0;

            const currentImagesArray =
              property.images || [];

            return (
              <div
                key={property.id}
                className="group w-full min-w-0 bg-white border border-slate-200 rounded-[36px] overflow-hidden shadow-sm hover:shadow-[0_20px_60px_rgba(15,23,42,0.12)] hover:-translate-y-2 transition-all duration-500 flex flex-col relative"
              >
                {/* IMAGE SECTION */}
                <div className="relative h-[300px] sm:h-[420px] overflow-hidden bg-slate-900">
                  <img
                    src={
                      currentImagesArray[currentImgIndex]
                    }
                    alt={property.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  {/* OVERLAY */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/20" />

                  {/* LEFT ARROW */}
                  {currentImagesArray.length > 1 && (
                    <>
                      <button
                        onClick={(e) =>
                          handlePrevImage(
                            e,
                            property.id,
                            currentImagesArray.length
                          )
                        }
                        className="absolute left-4 sm:left-6 top-1/2 -translate-y-1/2 w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-black/45 backdrop-blur-xl text-white flex items-center justify-center border border-white/30 shadow-[0_10px_40px_rgba(0,0,0,0.4)] transition-all duration-300 hover:bg-[#F97316] hover:scale-110 active:scale-95 z-20"
                      >
                        <ChevronLeft
                          size={38}
                          strokeWidth={2.8}
                        />
                      </button>

                      {/* RIGHT ARROW */}
                      <button
                        onClick={(e) =>
                          handleNextImage(
                            e,
                            property.id,
                            currentImagesArray.length
                          )
                        }
                        className="absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-black/45 backdrop-blur-xl text-white flex items-center justify-center border border-white/30 shadow-[0_10px_40px_rgba(0,0,0,0.4)] transition-all duration-300 hover:bg-[#F97316] hover:scale-110 active:scale-95 z-20"
                      >
                        <ChevronRight
                          size={38}
                          strokeWidth={2.8}
                        />
                      </button>
                    </>
                  )}

                  {/* DOTS */}
                  <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-10">
                    {currentImagesArray.map((_, idx) => (
                      <span
                        key={idx}
                        className={`h-2 rounded-full transition-all duration-300 ${
                          currentImgIndex === idx
                            ? 'w-8 bg-[#F97316]'
                            : 'w-2 bg-white/60'
                        }`}
                      />
                    ))}
                  </div>

                  {/* BADGE */}
                  <div className="absolute top-5 left-5 z-20">
                    <span className="text-[10px] uppercase tracking-[3px] font-bold bg-[#0D2B5C]/90 backdrop-blur-xl text-white px-5 py-2.5 rounded-2xl shadow-lg">
                      {property.badge}
                    </span>
                  </div>

                  {/* FAVORITE */}
                  <button
                    onClick={() =>
                      toggleFavorite(property.id)
                    }
                    className="absolute top-5 right-5 z-20 w-12 h-12 rounded-2xl bg-white/90 backdrop-blur-xl flex items-center justify-center shadow-lg hover:bg-white transition-all duration-300"
                  >
                    <Heart
                      size={20}
                      fill={
                        favorites.includes(property.id)
                          ? '#ef4444'
                          : 'transparent'
                      }
                      className={`transition-all duration-300 ${
                        favorites.includes(property.id)
                          ? 'text-red-500 scale-110'
                          : 'text-[#0F172A]'
                      }`}
                    />
                  </button>
                </div>

                {/* CONTENT */}
                <div className="p-6 sm:p-8 flex flex-col flex-grow w-full">

                  {/* TOP ROW */}
                  <div className="flex justify-between items-start gap-4 mb-5 w-full">
                    
                    {/* LEFT */}
                    <div className="flex flex-col min-w-0 flex-1">
                      <span className="text-[11px] uppercase font-bold tracking-[3px] text-[#F97316] mb-3">
                        {property.type}
                      </span>

                      <h3 className="font-serif text-2xl sm:text-3xl xl:text-[34px] font-bold text-[#0F172A] leading-tight break-words group-hover:text-[#0D2B5C] transition-colors duration-300">
                        {property.title}
                      </h3>
                    </div>

                    {/* RIGHT */}
                    <div className="flex flex-col items-end flex-shrink-0">
                      <span className="text-[11px] font-semibold bg-slate-100 text-slate-500 px-4 py-1.5 rounded-xl whitespace-nowrap mb-4">
                        View {currentImgIndex + 1}/
                        {currentImagesArray.length}
                      </span>

                      <span className="text-2xl sm:text-3xl font-serif text-[#0D2B5C] font-bold text-right leading-none">
                        {property.price}
                      </span>
                    </div>
                  </div>

                  {/* LOCATION */}
                  <div className="flex items-center gap-2 text-slate-500 mb-8">
                    <MapPin
                      size={16}
                      className="text-[#F97316] flex-shrink-0"
                    />

                    <span className="text-sm font-medium tracking-wide">
                      {property.location}
                    </span>
                  </div>

                  {/* DETAILS */}
                  <div className="w-full flex justify-center pt-6 border-t border-slate-200 overflow-hidden">
                    <div className="grid grid-cols-3 gap-3 sm:gap-4 w-full max-w-[520px]">
                      
                      {/* BEDS */}
                      <div className="group/detail max-w-[140px] mx-auto bg-gradient-to-br from-slate-50 to-white p-3 sm:p-5 rounded-[28px] border border-slate-100 hover:border-[#F97316]/30 hover:shadow-lg transition-all duration-300 text-center w-full">
                        <div className="flex justify-center mb-3">
                          <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-[#F97316]/10 flex items-center justify-center group-hover/detail:bg-[#F97316] transition-all duration-300">
                            <BedDouble
                              className="text-[#F97316] group-hover/detail:text-white transition-all duration-300"
                              size={22}
                            />
                          </div>
                        </div>

                        <span className="block text-lg sm:text-2xl font-bold text-[#0F172A] mb-1">
                          {property.beds}
                        </span>

                        <span className="text-[10px] sm:text-[11px] text-slate-400 uppercase tracking-[2px]">
                          Bedrooms
                        </span>
                      </div>

                      {/* BATHS */}
                      <div className="group/detail max-w-[140px] mx-auto bg-gradient-to-br from-slate-50 to-white p-3 sm:p-5 rounded-[28px] border border-slate-100 hover:border-[#F97316]/30 hover:shadow-lg transition-all duration-300 text-center w-full">
                        <div className="flex justify-center mb-3">
                          <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-[#F97316]/10 flex items-center justify-center group-hover/detail:bg-[#F97316] transition-all duration-300">
                            <Bath
                              className="text-[#F97316] group-hover/detail:text-white transition-all duration-300"
                              size={22}
                            />
                          </div>
                        </div>

                        <span className="block text-lg sm:text-2xl font-bold text-[#0F172A] mb-1">
                          {property.baths}
                        </span>

                        <span className="text-[10px] sm:text-[11px] text-slate-400 uppercase tracking-[2px]">
                          Bathrooms
                        </span>
                      </div>

                      {/* AREA */}
                      <div className="group/detail max-w-[140px] mx-auto bg-gradient-to-br from-slate-50 to-white p-3 sm:p-5 rounded-[28px] border border-slate-100 hover:border-[#F97316]/30 hover:shadow-lg transition-all duration-300 text-center w-full">
                        <div className="flex justify-center mb-3">
                          <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-[#F97316]/10 flex items-center justify-center group-hover/detail:bg-[#F97316] transition-all duration-300">
                            <Maximize
                              className="text-[#F97316] group-hover/detail:text-white transition-all duration-300"
                              size={22}
                            />
                          </div>
                        </div>

                        <span className="block text-lg sm:text-2xl font-bold text-[#0F172A] mb-1">
                          {property.sqft
                            .toLowerCase()
                            .includes('sqft')
                            ? property.sqft.split(' ')[0]
                            : property.sqft}
                        </span>

                        <span className="text-[10px] sm:text-[11px] text-slate-400 uppercase tracking-[2px]">
                          Area
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* BUTTON */}
                  <Button className="mt-8 w-full rounded-2xl bg-gradient-to-r from-[#F97316] to-[#FB923C] hover:scale-[1.02] transition-all duration-300 py-4 text-white text-[11px] uppercase tracking-[3px] font-bold shadow-[0_10px_30px_rgba(249,115,22,0.3)]">
                    Explore Property
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}