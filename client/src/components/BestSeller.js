import React, { useContext, useMemo } from 'react';
import { ShopContext } from '../context/ShopContext';
import Title from './Title';
import ProductItem from './ProductItem';

const BestSeller = () => {
  const { products, loadingProducts } = useContext(ShopContext);

  const bestSellers = useMemo(
    () => products.filter((item) => item.bestseller).slice(0, 5),
    [products]
  );

  return (
    <section className="max-w-[1360px] mx-auto px-5 md:px-8 lg:px-12 pb-16 lg:pb-20">
      <div className="flex flex-col items-center text-center gap-2 mb-10">
        <Title text1="BEST" text2="SELLERS" />
        <p className="font-body text-[14px] leading-[22px] text-[#6E6A6F] max-w-xl">
          Our most-requested atelier staples, celebrated for timeless drape and enduring construction.
        </p>
      </div>

      {loadingProducts ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {Array.from({ length: 5 }).map((_, idx) => (
            <div key={idx} className="flex flex-col gap-3 animate-pulse">
              <div className="w-full aspect-[3/4] bg-[#F3F2F4] rounded-sm" />
              <div className="h-4 w-3/4 bg-[#F3F2F4] rounded-sm" />
              <div className="h-4 w-1/3 bg-[#F3F2F4] rounded-sm" />
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 items-stretch">
          {bestSellers.map((item) => (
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
    </section>
  );
};

export default BestSeller;
