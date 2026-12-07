import React from 'react';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className="max-w-[1360px] mx-auto px-5 md:px-8 lg:px-12 pt-6 pb-16">
      <div className="grid grid-cols-1 md:grid-cols-12 border border-[#E5E1E6] bg-[#FAF8F9]">
        {/* Left Copy */}
        <div className="md:col-span-6 flex flex-col justify-center px-7 py-12 md:px-12 lg:px-16 lg:py-20 gap-5">
          <div className="flex items-center gap-3">
            <span className="w-10 h-0.5 bg-[#3A383A] inline-block" aria-hidden="true" />
            <span className="font-label text-[13px] font-semibold uppercase tracking-[0.75px] text-[#3A383A]">
              Our Bestsellers
            </span>
          </div>
          <h1 className="font-display text-[36px] sm:text-[44px] lg:text-[52px] font-semibold leading-[1.12] tracking-[-0.5px] text-[#3A383A]">
            Latest Arrivals
          </h1>
          <p className="font-body text-[15px] sm:text-[16px] leading-[26px] text-[#6E6A6F] max-w-md">
            Architectural tailoring, breathable organic cotton, and quiet seasonal silhouettes crafted for enduring wardrobes.
          </p>
          <div className="pt-2">
            <Link
              to="/collection"
              className="inline-flex items-center gap-3 px-7 py-3.5 rounded-sm bg-[#C288A4] hover:bg-[#A66A87] text-[#FFFFFF] font-label text-[13px] font-semibold uppercase tracking-[0.75px] transition-colors duration-150 group"
            >
              <span>Shop Now</span>
              <span className="w-6 h-0.5 bg-[#FFFFFF]/80 group-hover:w-9 transition-all duration-150 inline-block" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Right Hero Image */}
        <div className="md:col-span-6 bg-[#F3F2F4] overflow-hidden min-h-[340px] md:min-h-[480px] lg:min-h-[520px]">
          <img
            src="/assets/hero_img.png"
            alt="FOREVER. editorial lookbook featuring contemporary silhouettes"
            className="w-full h-full object-cover object-top"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
