import React, { useContext, useMemo, useState } from 'react';
import { ShopContext } from '../context/ShopContext';
import Title from '../components/Title';
import ProductItem from '../components/ProductItem';

const CATEGORIES = ['Men', 'Women', 'Kids'];
const SUBCATEGORIES = ['Topwear', 'Bottomwear', 'Winterwear'];

const Collection = () => {
  const { products, loadingProducts, search, showSearch } = useContext(ShopContext);
  const [showFilter, setShowFilter] = useState(false);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedSubCategories, setSelectedSubCategories] = useState([]);
  const [sortType, setSortType] = useState('relevant');

  const toggleCategory = (value) => {
    setSelectedCategories((prev) =>
      prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value]
    );
  };

  const toggleSubCategory = (value) => {
    setSelectedSubCategories((prev) =>
      prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value]
    );
  };

  const filteredProducts = useMemo(() => {
    let list = [...products];

    if (search.trim()) {
      const q = search.trim().toLowerCase();
      list = list.filter(
        (item) =>
          item.name.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q) ||
          item.subCategory.toLowerCase().includes(q)
      );
    }

    if (selectedCategories.length > 0) {
      list = list.filter((item) => selectedCategories.includes(item.category));
    }

    if (selectedSubCategories.length > 0) {
      list = list.filter((item) => selectedSubCategories.includes(item.subCategory));
    }

    if (sortType === 'low-high') {
      list.sort((a, b) => a.price - b.price);
    } else if (sortType === 'high-low') {
      list.sort((a, b) => b.price - a.price);
    }

    return list;
  }, [products, search, showSearch, selectedCategories, selectedSubCategories, sortType]);

  const clearFilters = () => {
    setSelectedCategories([]);
    setSelectedSubCategories([]);
  };

  return (
    <section className="max-w-[1360px] mx-auto px-5 md:px-8 lg:px-12 py-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Filter Sidebar */}
        <aside aria-label="Product filters" className="lg:col-span-3 flex flex-col gap-5 lg:sticky lg:top-28">
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => setShowFilter((prev) => !prev)}
              className="inline-flex items-center gap-2 font-title text-[18px] font-semibold uppercase tracking-wider text-[#3A383A]"
            >
              Filters
              <img
                src="/assets/dropdown_icon.png"
                alt=""
                className={`h-3 lg:hidden transition-transform duration-150 ${
                  showFilter ? 'rotate-90' : ''
                }`}
              />
            </button>

            {(selectedCategories.length > 0 || selectedSubCategories.length > 0) && (
              <button
                type="button"
                onClick={clearFilters}
                className="text-[12px] font-semibold uppercase text-[#A66A87] hover:underline"
              >
                Reset
              </button>
            )}
          </div>

          <div className={`${showFilter ? 'flex' : 'hidden'} lg:flex flex-col gap-5`}>
            {/* Category Filter */}
            <div className="p-5 rounded-sm border border-[#E5E1E6] bg-[#FFFFFF] flex flex-col gap-3">
              <h3 className="font-label text-[12px] font-semibold uppercase tracking-[0.5px] text-[#3A383A]">
                Categories
              </h3>
              <div className="flex flex-col gap-2.5">
                {CATEGORIES.map((cat) => {
                  const checked = selectedCategories.includes(cat);
                  return (
                    <label
                      key={cat}
                      className="inline-flex items-center gap-2.5 cursor-pointer select-none"
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleCategory(cat)}
                        className="w-4 h-4 rounded-sm border-[#E5E1E6] accent-[#C288A4] cursor-pointer"
                      />
                      <span
                        className={`font-body text-[13px] ${
                          checked ? 'text-[#3A383A] font-medium' : 'text-[#6E6A6F]'
                        }`}
                      >
                        {cat}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* SubCategory Filter */}
            <div className="p-5 rounded-sm border border-[#E5E1E6] bg-[#FFFFFF] flex flex-col gap-3">
              <h3 className="font-label text-[12px] font-semibold uppercase tracking-[0.5px] text-[#3A383A]">
                Type
              </h3>
              <div className="flex flex-col gap-2.5">
                {SUBCATEGORIES.map((sub) => {
                  const checked = selectedSubCategories.includes(sub);
                  return (
                    <label
                      key={sub}
                      className="inline-flex items-center gap-2.5 cursor-pointer select-none"
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleSubCategory(sub)}
                        className="w-4 h-4 rounded-sm border-[#E5E1E6] accent-[#C288A4] cursor-pointer"
                      />
                      <span
                        className={`font-body text-[13px] ${
                          checked ? 'text-[#3A383A] font-medium' : 'text-[#6E6A6F]'
                        }`}
                      >
                        {sub}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>
          </div>
        </aside>

        {/* Right Product Grid */}
        <div className="lg:col-span-9 flex flex-col gap-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Title text1="ALL" text2="COLLECTIONS" />

            <div className="flex items-center gap-3">
              <span className="text-[13px] text-[#6E6A6F] tabular-nums hidden sm:inline">
                {filteredProducts.length} items
              </span>
              <label htmlFor="sort-select" className="sr-only">
                Sort products
              </label>
              <select
                id="sort-select"
                value={sortType}
                onChange={(e) => setSortType(e.target.value)}
                className="px-3.5 py-2 rounded-sm bg-[#FFFFFF] border border-[#E5E1E6] font-body text-[13px] text-[#3A383A] focus:border-[#C288A4] focus:outline-none"
              >
                <option value="relevant">Sort by: Relevant</option>
                <option value="low-high">Sort by: Low to High</option>
                <option value="high-low">Sort by: High to Low</option>
              </select>
            </div>
          </div>

          {loadingProducts ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-8">
              {Array.from({ length: 8 }).map((_, idx) => (
                <div key={idx} className="flex flex-col gap-3 animate-pulse">
                  <div className="w-full aspect-[3/4] bg-[#F3F2F4] rounded-sm" />
                  <div className="h-4 w-3/4 bg-[#F3F2F4] rounded-sm" />
                  <div className="h-4 w-1/3 bg-[#F3F2F4] rounded-sm" />
                </div>
              ))}
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="border border-[#E5E1E6] bg-[#FAF8F9] rounded-md py-16 px-6 text-center flex flex-col items-center gap-3">
              <p className="font-headline text-[22px] text-[#3A383A]">No garments match your selection</p>
              <p className="text-[14px] text-[#6E6A6F]">
                Try clearing one of your category filters or adjusting your search query.
              </p>
              <button
                type="button"
                onClick={clearFilters}
                className="mt-2 px-6 py-2.5 rounded-sm bg-[#C288A4] hover:bg-[#A66A87] text-[#FFFFFF] text-[12px] font-semibold uppercase tracking-[0.75px]"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-8 items-stretch">
              {filteredProducts.map((item) => (
                <ProductItem
                  key={item._id}
                  id={item._id}
                  image={item.image}
                  name={item.name}
                  price={item.price}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Collection;
