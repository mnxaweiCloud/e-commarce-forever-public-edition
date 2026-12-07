import React from 'react';
import { toast } from 'react-toastify';
import Title from '../components/Title';
import NewsletterBox from '../components/NewsletterBox';

const Contact = () => {
  return (
    <div>
      <section className="max-w-[1360px] mx-auto px-5 md:px-8 lg:px-12 py-10">
        <div className="flex justify-center mb-12">
          <Title text1="CONTACT" text2="US" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pb-14">
          <div className="lg:col-span-6 aspect-[4/3] bg-[#F3F2F4] rounded-sm overflow-hidden border border-[#E5E1E6]">
            <img
              src="/assets/contact_img.png"
              alt="FOREVER. SoHo Flagship Atelier"
              className="w-full h-full object-cover object-top"
            />
          </div>

          <div className="lg:col-span-6 flex flex-col gap-5 lg:pl-6">
            <h3 className="font-title text-[18px] font-semibold text-[#3A383A]">Our Store</h3>
            <p className="font-body text-[14px] leading-[22px] text-[#6E6A6F]">
              547 Mercer Street, Suite 402
              <br />
              New York, NY 10013, USA
            </p>
            <p className="font-body text-[14px] leading-[22px] text-[#6E6A6F] tabular-nums">
              Tel: +1 (212) 555-0194
              <br />
              Email: concierge@foreveratelier.com
            </p>

            <h3 className="font-title text-[18px] font-semibold text-[#3A383A] pt-3">
              Careers at FOREVER.
            </h3>
            <p className="font-body text-[14px] leading-[22px] text-[#6E6A6F] max-w-md">
              Learn more about our design studio, merchandising, and client advisory openings in New York and Paris.
            </p>
            <div className="pt-1">
              <button
                type="button"
                onClick={() =>
                  toast.info(
                    'Current openings: Pattern Maker (NYC) & Client Stylist (Paris). Send portfolios to careers@foreveratelier.com.'
                  )
                }
                className="inline-flex items-center justify-center px-7 py-3 rounded-sm border border-[#3A383A] bg-[#FFFFFF] hover:bg-[#C288A4] hover:border-[#C288A4] hover:text-[#FFFFFF] font-label text-[13px] font-semibold uppercase tracking-[0.75px] text-[#3A383A] transition-colors"
              >
                Explore Jobs
              </button>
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

export default Contact;
