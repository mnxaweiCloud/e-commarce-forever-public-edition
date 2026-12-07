import React, { useState } from 'react';
import { toast } from 'react-toastify';

const NewsletterBox = () => {
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    toast.success('Welcome to FOREVER. Check your inbox for your 20% atelier privilege code.');
    setEmail('');
  };

  return (
    <section className="max-w-[1360px] mx-auto px-5 md:px-8 lg:px-12 py-16 lg:py-20">
      <div className="max-w-2xl mx-auto text-center flex flex-col items-center gap-4">
        <h2 className="font-headline text-[24px] sm:text-[28px] font-medium text-[#3A383A]">
          Subscribe now &amp; get 20% off
        </h2>
        <p className="font-body text-[14px] leading-[22px] text-[#6E6A6F]">
          Join the FOREVER. private list for early seasonal previews, atelier notes, and 20% off your first order.
        </p>
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-lg flex flex-col sm:flex-row items-stretch gap-2 mt-2"
        >
          <label htmlFor="newsletter-email" className="sr-only">
            Email address
          </label>
          <input
            id="newsletter-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className="flex-1 px-4 py-3.5 rounded-sm bg-[#F3F2F4] border border-[#E5E1E6] text-[14px] text-[#3A383A] placeholder:text-[#6E6A6F] focus:bg-[#FFFFFF] focus:border-[#C288A4] focus:outline-none focus:ring-1 focus:ring-[#C288A4]"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center px-8 py-3.5 rounded-sm bg-[#C288A4] hover:bg-[#A66A87] text-[#FFFFFF] font-label text-[13px] font-semibold uppercase tracking-[0.75px] transition-colors duration-150"
          >
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
};

export default NewsletterBox;
