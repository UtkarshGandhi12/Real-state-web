import React, { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  BedDouble,
  Bath,
  Maximize,
  MapPin
} from "lucide-react";

import Container from "./common/Container";
import SectionHeading from "./common/SectionHeading";
import { luxuryProperties } from "../data/mockData";

export default function PropertyGrid() {
  const [gridSlideIndexes, setGridSlideIndexes] = useState(
    luxuryProperties.reduce(
      (acc, curr) => ({
        ...acc,
        [curr.id]: 0
      }),
      {}
    )
  );

  const triggerNextSlide = (
    e,
    cardId,
    totalImages
  ) => {
    e.stopPropagation();

    setGridSlideIndexes((prev) => ({
      ...prev,
      [cardId]:
        (prev[cardId] + 1) % totalImages
    }));
  };

  const triggerPrevSlide = (
    e,
    cardId,
    totalImages
  ) => {
    e.stopPropagation();

    setGridSlideIndexes((prev) => ({
      ...prev,
      [cardId]:
        (prev[cardId] - 1 + totalImages) %
        totalImages
    }));
  };

  return (
    <section className="pb-24 bg-white overflow-hidden">
      <Container>
        {/* HEADER */}
        <div className="mb-16 max-w-3xl">
          <SectionHeading
            subtitle="Secondary Tier Collection"
            title="Ultra-Discreet Off-Market Portfolio Assets"
          />

          <p className="mt-5 text-slate-500 leading-relaxed">
            A handpicked collection of premium luxury
            residences crafted for elite lifestyles,
            world-class comfort, and timeless elegance.
          </p>
        </div>

        {/* GRID */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 w-full">
          {luxuryProperties.map((property) => {
            const currentActiveIndex =
              gridSlideIndexes[property.id] || 0;

            const imagesList =
              property.images || [];

            return (
              <div
                key={property.id}
                className="group bg-white rounded-[36px] overflow-hidden border border-slate-200 shadow-sm hover:shadow-[0_20px_60px_rgba(15,23,42,0.12)] transition-all duration-500 w-full min-w-0"
              >
                {/* IMAGE */}
                <div className="relative h-[300px] sm:h-[420px] overflow-hidden bg-slate-900">
                  <img
                    src={
                      imagesList[currentActiveIndex]
                    }
                    alt={property.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  {/* OVERLAY */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

                  {/* ARROWS */}
                  {imagesList.length > 1 && (
                    <>
                      {/* LEFT */}
                      <button
                        onClick={(e) =>
                          triggerPrevSlide(
                            e,
                            property.id,
                            imagesList.length
                          )
                        }
                        className="absolute left-4 sm:left-6 top-1/2 -translate-y-1/2 z-20 w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-black/45 backdrop-blur-xl border border-white/20 flex items-center justify-center text-white shadow-2xl hover:bg-[#F97316] transition-all duration-300"
                      >
                        <ChevronLeft
                          size={38}
                          strokeWidth={2.8}
                        />
                      </button>

                      {/* RIGHT */}
                      <button
                        onClick={(e) =>
                          triggerNextSlide(
                            e,
                            property.id,
                            imagesList.length
                          )
                        }
                        className="absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 z-20 w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-black/45 backdrop-blur-xl border border-white/20 flex items-center justify-center text-white shadow-2xl hover:bg-[#F97316] transition-all duration-300"
                      >
                        <ChevronRight
                          size={38}
                          strokeWidth={2.8}
                        />
                      </button>
                    </>
                  )}

                  {/* DOTS */}
                  <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-20">
                    {imagesList.map((_, idx) => (
                      <span
                        key={idx}
                        className={`h-2 rounded-full transition-all duration-300 ${
                          currentActiveIndex === idx
                            ? "w-8 bg-[#F97316]"
                            : "w-2 bg-white/60"
                        }`}
                      />
                    ))}
                  </div>

                  {/* BADGE */}
                  <div className="absolute top-5 left-5 z-20">
                    <span className="bg-[#0D2B5C]/90 backdrop-blur-xl text-white px-5 py-2 rounded-2xl text-[10px] tracking-[3px] uppercase font-bold">
                      {property.badge}
                    </span>
                  </div>
                </div>

                {/* CONTENT */}
                <div className="p-6 sm:p-8 flex flex-col items-center text-center w-full">
                  {/* TYPE */}
                  <span className="text-[11px] uppercase font-bold tracking-[4px] text-[#F97316] mb-3">
                    {property.type}
                  </span>

                  {/* TITLE */}
                  <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#0F172A] mb-4 leading-tight break-words max-w-xl">
                    {property.title}
                  </h3>

                  {/* LOCATION */}
                  <div className="flex items-center gap-2 text-slate-500 mb-5">
                    <MapPin
                      size={16}
                      className="text-[#F97316]"
                    />

                    <span className="text-sm font-medium">
                      {property.location}
                    </span>
                  </div>

                  {/* PRICE */}
                  <div className="text-3xl sm:text-4xl font-serif font-bold text-[#0D2B5C] mb-8 break-words">
                    {property.price}
                  </div>

                  {/* DETAILS */}
                  <div className="w-full grid grid-cols-3 gap-3 sm:gap-5 pt-6 border-t border-slate-200">
                    {/* BED */}
                    <div className="bg-slate-50 p-4 sm:p-5 rounded-3xl border border-slate-100 text-center">
                      <div className="flex justify-center mb-3">
                        <div className="w-12 h-12 rounded-2xl bg-[#F97316]/10 flex items-center justify-center">
                          <BedDouble
                            size={22}
                            className="text-[#F97316]"
                          />
                        </div>
                      </div>

                      <span className="block text-xl sm:text-2xl font-bold text-[#0F172A] mb-1">
                        {property.beds}
                      </span>

                      <span className="text-[10px] uppercase tracking-[2px] text-slate-400">
                        Beds
                      </span>
                    </div>

                    {/* BATH */}
                    <div className="bg-slate-50 p-4 sm:p-5 rounded-3xl border border-slate-100 text-center">
                      <div className="flex justify-center mb-3">
                        <div className="w-12 h-12 rounded-2xl bg-[#F97316]/10 flex items-center justify-center">
                          <Bath
                            size={22}
                            className="text-[#F97316]"
                          />
                        </div>
                      </div>

                      <span className="block text-xl sm:text-2xl font-bold text-[#0F172A] mb-1">
                        {property.baths}
                      </span>

                      <span className="text-[10px] uppercase tracking-[2px] text-slate-400">
                        Baths
                      </span>
                    </div>

                    {/* AREA */}
                    <div className="bg-slate-50 p-4 sm:p-5 rounded-3xl border border-slate-100 text-center">
                      <div className="flex justify-center mb-3">
                        <div className="w-12 h-12 rounded-2xl bg-[#F97316]/10 flex items-center justify-center">
                          <Maximize
                            size={22}
                            className="text-[#F97316]"
                          />
                        </div>
                      </div>

                      <span className="block text-xl sm:text-2xl font-bold text-[#0F172A] mb-1">
                        {property.sqft}
                      </span>

                      <span className="text-[10px] uppercase tracking-[2px] text-slate-400">
                        Area
                      </span>
                    </div>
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