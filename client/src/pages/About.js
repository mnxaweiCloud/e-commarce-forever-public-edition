import React from 'react';
import Title from '../components/Title';
import NewsletterBox from '../components/NewsletterBox';

const About = () => {
  return (
    <div>
      <section className="max-w-[1360px] mx-auto px-5 md:px-8 lg:px-12 py-10">
        <div className="flex justify-center mb-12">
          <Title text1="ABOUT" text2="US" />
        </div>

        {/* Brand Story + Mission */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pb-16">
          <div className="lg:col-span-5 aspect-[4/5] bg-[#F3F2F4] rounded-sm overflow-hidden border border-[#E5E1E6]">
            <img
              src="/assets/about_img.png"
              alt="FOREVER. atelier craftsmanship"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="lg:col-span-7 flex flex-col gap-5 lg:pl-4">
            <p className="font-body text-[16px] leading-[26px] text-[#6E6A6F]">
              FOREVER. was founded on a singular conviction: modern dressing should feel unhurried, architectural, and enduring. From our New York design studio, we partner with heritage mills across Italy and Japan to craft garments that transcend seasonal noise.
            </p>
            <p className="font-body text-[14px] leading-[22px] text-[#6E6A6F]">
              Every collection balances fluid natural fibers—mulberry silk, brushed merino, organic cotton poplin—with restrained tailoring designed to move effortlessly from morning studio hours to evening gatherings.
            </p>
            <h3 className="font-title text-[18px] font-semibold text-[#3A383A] pt-2">
              Our Mission
            </h3>
            <p className="font-body text-[14px] leading-[22px] text-[#6E6A6F]">
              Our mission is to empower thoughtful wardrobes through transparent craftsmanship, timeless silhouettes, and attentive client care from atelier to doorstep.
            </p>
          </div>
        </div>

        {/* Why Choose Us */}
        <div className="pb-10">
          <div className="mb-8">
            <Title text1="WHY" text2="CHOOSE US" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 border border-[#E5E1E6] divide-y md:divide-y-0 md:divide-x divide-[#E5E1E6] bg-[#FAF8F9]">
            <div className="p-8 lg:p-10 flex flex-col gap-3">
              <h4 className="font-title text-[15px] font-semibold text-[#3A383A]">
                Quality Assurance
              </h4>
              <p className="font-body text-[13px] leading-5 text-[#6E6A6F]">
                Each garment undergoes multi-point atelier inspection for seam integrity, fabric weight, and colorfastness.
              </p>
            </div>
            <div className="p-8 lg:p-10 flex flex-col gap-3">
              <h4 className="font-title text-[15px] font-semibold text-[#3A383A]">
                Comfort &amp; Convenience
              </h4>
              <p className="font-body text-[13px] leading-5 text-[#6E6A6F]">
                Intuitive sizing guidance, express courier dispatch, and 7-day complimentary doorstep returns.
              </p>
            </div>
            <div className="p-8 lg:p-10 flex flex-col gap-3">
              <h4 className="font-title text-[15px] font-semibold text-[#3A383A]">
                Exceptional Service
              </h4>
              <p className="font-body text-[13px] leading-5 text-[#6E6A6F]">
                Dedicated client advisors are available around the clock for fit consultations and order support.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="border-t border-[#E5E1E6]">
        <NewsletterBox />
      </div>
    </div>
  );
};

export default About;
