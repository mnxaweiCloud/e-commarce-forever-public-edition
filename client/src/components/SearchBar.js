import React, { useContext, useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';

const SearchBar = () => {
  const { search, setSearch, showSearch, setShowSearch } = useContext(ShopContext);
  const [visible, setVisible] = useState(false);
  const location = useLocation();

  useEffect(() => {
    if (location.pathname.includes('collection')) {
      setVisible(true);
    } else {
      setVisible(false);
    }
  }, [location]);

  if (!(showSearch && visible)) {
    return null;
  }

  return (
    <section className="bg-[#FAF8F9] border-b border-[#E5E1E6] py-5">
      <div className="max-w-[1360px] mx-auto px-5 md:px-8 lg:px-12 flex items-center justify-center gap-3">
        <div className="relative w-full max-w-xl flex items-center">
          <img
            src="/assets/search_icon.png"
            alt=""
            className="w-4 h-4 object-contain absolute left-4 pointer-events-none opacity-65"
          />
          <label htmlFor="collection-search-input" className="sr-only">
            Search garments
          </label>
          <input
            id="collection-search-input"
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search cotton tops, denim jackets, trousers..."
            className="w-full pl-11 pr-10 py-2.5 rounded-full bg-[#FFFFFF] border border-[#E5E1E6] text-[14px] text-[#3A383A] placeholder:text-[#6E6A6F] focus:border-[#C288A4] focus:outline-none focus:ring-1 focus:ring-[#C288A4]"
          />
          {search && (
            <button
              type="button"
              onClick={() => setSearch('')}
              aria-label="Clear search query"
              className="absolute right-3.5 text-[#6E6A6F] hover:text-[#3A383A] text-[12px] font-semibold uppercase"
            >
              Clear
            </button>
          )}
        </div>
        <button
          type="button"
          onClick={() => setShowSearch(false)}
          aria-label="Close search bar"
          className="inline-flex items-center justify-center w-9 h-9 rounded-full hover:bg-[#F3F2F4] transition-colors"
        >
          <img src="/assets/cross_icon.png" alt="Close" className="w-3.5 h-3.5 object-contain" />
        </button>
      </div>
    </section>
  );
};

export default SearchBar;
