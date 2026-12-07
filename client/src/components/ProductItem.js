import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';
import { getFallbackAssetPath, resolveProductImage } from '../utils/imageUrl';

const ProductItem = ({ id, image, name, price }) => {
  const { currency, backendUrl } = useContext(ShopContext);
  const firstImage = Array.isArray(image) ? image[0] : image;
  const imgSrc = resolveProductImage(firstImage, backendUrl);

  return (
    <Link
      to={`/product/${id}`}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="group flex flex-col gap-3 h-full"
    >
      <div className="w-full aspect-[3/4] bg-[#F3F2F4] overflow-hidden rounded-sm border border-[#E5E1E6]/60">
        <img
          src={imgSrc}
          alt={name}
          loading="lazy"
          onError={(e) => {
            const fallback = getFallbackAssetPath(firstImage);
            if (!e.currentTarget.dataset.fallbackApplied) {
              e.currentTarget.dataset.fallbackApplied = 'true';
              e.currentTarget.src = fallback;
            }
          }}
          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-400 ease-image-zoom"
        />
      </div>
      <div className="flex flex-col gap-1">
        <h3 className="font-body text-[14px] leading-5 text-[#3A383A] group-hover:text-[#A66A87] transition-colors duration-150 line-clamp-2">
          {name}
        </h3>
        <p className="font-title text-[15px] font-semibold text-[#3A383A] tabular-nums">
          {currency}
          {Number(price).toFixed(2)}
        </p>
      </div>
    </Link>
  );
};

export default ProductItem;
