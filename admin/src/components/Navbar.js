import React from 'react';

const Navbar = ({ setToken }) => {
  const clientUrl = process.env.REACT_APP_CLIENT_URL || 'http://localhost:3000';

  return (
    <header className="sticky top-0 z-30 bg-[#FFFFFF] border-b border-[#E5E1E6] px-5 md:px-8 lg:px-12 h-16 flex items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <a href={clientUrl} target="_blank" rel="noreferrer" className="inline-flex items-baseline gap-0.5">
          <span className="font-title text-[20px] font-semibold tracking-[0.2em] text-[#3A383A] uppercase">
            FOREVER
          </span>
          <span className="w-2 h-2 rounded-full bg-[#C288A4] inline-block" aria-hidden="true" />
        </a>
        <span className="px-2.5 py-0.5 rounded-full border border-[#C288A4] font-label text-[11px] font-semibold uppercase tracking-[0.5px] text-[#3A383A]">
          Admin Panel
        </span>
      </div>

      <div className="flex items-center gap-3">
        <a
          href={clientUrl}
          target="_blank"
          rel="noreferrer"
          className="hidden sm:inline-flex px-4 py-2 rounded-full border border-[#E5E1E6] hover:border-[#C288A4] text-[12px] font-semibold uppercase tracking-[0.5px] text-[#6E6A6F] hover:text-[#3A383A] transition-colors"
        >
          View Store
        </a>
        <button
          type="button"
          onClick={() => setToken('')}
          className="px-5 py-2 rounded-full bg-[#C288A4] hover:bg-[#A66A87] text-[#FFFFFF] font-label text-[12px] font-semibold uppercase tracking-[0.5px] whitespace-nowrap transition-colors"
        >
          Logout
        </button>
      </div>
    </header>
  );
};

export default Navbar;
