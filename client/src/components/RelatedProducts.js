import React, { useContext, useMemo } from 'react';
import { ShopContext } from '../context/ShopContext';
import Title from './Title';
import ProductItem from './ProductItem';

const RelatedProducts = ({ category, subCategory, currentId }) => {
  const { products } = useContext(ShopContext);

  const related = useMemo(() => {
    if (!products.length) return [];
    const exactMatches = products.filter(
      (item) =>
        item._id !== currentId &&
        item.category === category &&
        item.subCategory === subCategory
    );
    if (exactMatches.length >= 4) {
      return exactMatches.slice(0, 4);
    }
    const categoryMatches = products.filter(
      (item) =>
        item._id !== currentId &&
        item.category === category &&
        !exactMatches.some((e) => e._id === item._id)
    );
    return [...exactMatches, ...categoryMatches].slice(0, 4);
  }, [products, category, subCategory, currentId]);

  if (related.length === 0) return null;

  return (
    <section className="max-w-[1360px] mx-auto px-5 md:px-8 lg:px-12 py-12 lg:py-16">
      <div className="flex justify-center mb-8">
        <Title text1="RELATED" text2="PRODUCTS" />
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 items-stretch">
        {related.map((item) => (
          <ProductItem
            key={item._id}
            id={item._id}
            image={item.image}
            name={item.name}
            price={item.price}
          />
        ))}
      </div>
    </section>
  );
};

export default RelatedProducts;
