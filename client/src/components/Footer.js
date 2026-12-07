import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="border-t border-[#E5E1E6] bg-[#FFFFFF]">
      <div className="max-w-[1360px] mx-auto px-5 md:px-8 lg:px-12 py-14 grid grid-cols-1 md:grid-cols-12 gap-8">
        <div className="md:col-span-6 flex flex-col gap-4">
          <Link to="/" className="inline-flex items-baseline gap-0.5 w-fit">
            <span className="font-title text-[20px] font-semibold tracking-[0.2em] text-[#3A383A] uppercase">
              FOREVER
            </span>
            <span className="w-2 h-2 rounded-full bg-[#C288A4] inline-block" aria-hidden="true" />
          </Link>
          <p className="font-body text-[13px] leading-5 text-[#6E6A6F] max-w-md">
            FOREVER. is a contemporary fashion house dedicated to clean architectural silhouettes, noble natural fabrics, and thoughtful everyday luxury.
          </p>
        </div>

        <div className="md:col-span-3 flex flex-col gap-2.5">
          <h3 className="font-label text-[13px] font-semibold uppercase tracking-[0.75px] text-[#3A383A] mb-1">
            Company
          </h3>
          <ul className="flex flex-col gap-2">
            <li>
              <Link to="/" className="font-body text-[13px] text-[#6E6A6F] hover:text-[#3A383A]">
                Home
              </Link>
            </li>
            <li>
              <Link to="/about" className="font-body text-[13px] text-[#6E6A6F] hover:text-[#3A383A]">
                About us
              </Link>
            </li>
            <li>
              <Link to="/orders" className="font-body text-[13px] text-[#6E6A6F] hover:text-[#3A383A]">
                Delivery &amp; Orders
              </Link>
            </li>
            <li>
              <Link to="/contact" className="font-body text-[13px] text-[#6E6A6F] hover:text-[#3A383A]">
                Privacy policy
              </Link>
            </li>
          </ul>
        </div>

        <div className="md:col-span-3 flex flex-col gap-2.5">
          <h3 className="font-label text-[13px] font-semibold uppercase tracking-[0.75px] text-[#3A383A] mb-1">
            Get in Touch
          </h3>
          <ul className="flex flex-col gap-2">
            <li className="font-body text-[13px] text-[#6E6A6F] tabular-nums">+1 (212) 555-0194</li>
            <li className="font-body text-[13px] text-[#6E6A6F]">concierge@foreveratelier.com</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[#E5E1E6]">
        <div className="max-w-[1360px] mx-auto px-5 md:px-8 lg:px-12 py-5 text-center">
          <p className="font-body text-[13px] text-[#6E6A6F]">
            Copyright 2026 © FOREVER. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
