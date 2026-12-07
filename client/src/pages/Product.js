import React, { useContext, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { ShopContext } from '../context/ShopContext';
import RelatedProducts from '../components/RelatedProducts';
import { getFallbackAssetPath, resolveProductImage } from '../utils/imageUrl';

const Product = () => {
  const { productId } = useParams();
  const { products, currency, addToCart, backendUrl } = useContext(ShopContext);

  const [productData, setProductData] = useState(null);
  const [selectedImage, setSelectedImage] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [activeTab, setActiveTab] = useState('description');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    const found = products.find((item) => item._id === productId);
    if (found) {
      setProductData(found);
      setSelectedImage(found.image?.[0] || '');
      setSelectedSize('');
      setLoading(false);
      return;
    }

    const fetchSingle = async () => {
      try {
        setLoading(true);
        const res = await axios.post(`${backendUrl}/api/product/single`, { productId });
        if (active && res.data?.success && res.data.product) {
          setProductData(res.data.product);
          setSelectedImage(res.data.product.image?.[0] || '');
          setSelectedSize('');
        }
      } catch (err) {
        console.error('fetchSingle error:', err);
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchSingle();

    return () => {
      active = false;
    };
  }, [productId, products, backendUrl]);

  if (loading) {
    return (
      <div className="max-w-[1360px] mx-auto px-5 md:px-8 lg:px-12 py-12 animate-pulse">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-6 aspect-[3/4] bg-[#F3F2F4] rounded-sm" />
          <div className="md:col-span-6 flex flex-col gap-4">
            <div className="h-8 w-3/4 bg-[#F3F2F4]" />
            <div className="h-6 w-1/4 bg-[#F3F2F4]" />
            <div className="h-24 w-full bg-[#F3F2F4]" />
          </div>
        </div>
      </div>
    );
  }

  if (!productData) {
    return (
      <div className="max-w-[1360px] mx-auto px-5 md:px-8 lg:px-12 py-20 text-center">
        <h1 className="font-headline text-[28px] text-[#3A383A]">Garment Not Found</h1>
        <p className="text-[14px] text-[#6E6A6F] mt-2">
          This item may have been removed from our seasonal archive.
        </p>
      </div>
    );
  }

  const galleryImages = productData.image?.length ? productData.image : ['/assets/p_img1.png'];
  const sizesList = productData.sizes?.length ? productData.sizes : ['S', 'M', 'L', 'XL'];

  return (
    <div>
      {/* Two-Column Product Showcase */}
      <section className="max-w-[1360px] mx-auto px-5 md:px-8 lg:px-12 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Thumbnail Gallery + Main Frame */}
          <div className="lg:col-span-6 grid grid-cols-12 gap-4">
            <div className="col-span-3 sm:col-span-2 flex flex-col gap-3">
              {galleryImages.map((img, index) => {
                const isSelected = img === selectedImage;
                return (
                  <button
                    key={`${img}-${index}`}
                    type="button"
                    onClick={() => setSelectedImage(img)}
                    className={`aspect-[3/4] bg-[#F3F2F4] rounded-sm overflow-hidden transition-opacity ${
                      isSelected
                        ? 'border-2 border-[#C288A4] opacity-100'
                        : 'border border-[#E5E1E6] opacity-75 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={resolveProductImage(img, backendUrl)}
                      alt={`${productData.name} view ${index + 1}`}
                      onError={(e) => {
                        if (!e.currentTarget.dataset.fallbackApplied) {
                          e.currentTarget.dataset.fallbackApplied = 'true';
                          e.currentTarget.src = getFallbackAssetPath(img);
                        }
                      }}
                      className="w-full h-full object-cover"
                    />
                  </button>
                );
              })}
            </div>

            <div className="col-span-9 sm:col-span-10 aspect-[3/4] bg-[#F3F2F4] rounded-sm overflow-hidden border border-[#E5E1E6]/60">
              <img
                src={resolveProductImage(selectedImage || galleryImages[0], backendUrl)}
                alt={productData.name}
                onError={(e) => {
                  const targetImg = selectedImage || galleryImages[0];
                  if (!e.currentTarget.dataset.fallbackApplied) {
                    e.currentTarget.dataset.fallbackApplied = 'true';
                    e.currentTarget.src = getFallbackAssetPath(targetImg);
                  }
                }}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right: Metadata, Size Selector, Add to Cart */}
          <div className="lg:col-span-6 flex flex-col gap-4 lg:pl-6">
            <div className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.5px] text-[#6E6A6F]">
              <span>{productData.category}</span>
              <span>/</span>
              <span>{productData.subCategory}</span>
            </div>

            <h1 className="font-headline text-[28px] sm:text-[36px] font-medium leading-tight text-[#3A383A]">
              {productData.name}
            </h1>

            {/* Star Rating */}
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1" aria-label="4 out of 5 stars">
                <img src="/assets/star_icon.png" alt="" className="w-3.5 h-3.5" />
                <img src="/assets/star_icon.png" alt="" className="w-3.5 h-3.5" />
                <img src="/assets/star_icon.png" alt="" className="w-3.5 h-3.5" />
                <img src="/assets/star_icon.png" alt="" className="w-3.5 h-3.5" />
                <img src="/assets/star_dull_icon.png" alt="" className="w-3.5 h-3.5" />
              </div>
              <span className="font-body text-[13px] text-[#6E6A6F] tabular-nums">(122)</span>
            </div>

            <p className="font-title text-[26px] font-semibold text-[#3A383A] tabular-nums pt-1">
              {currency}
              {Number(productData.price).toFixed(2)}
            </p>

            <p className="font-body text-[14px] leading-[22px] text-[#6E6A6F] max-w-prose">
              {productData.description}
            </p>

            {/* Size Selector */}
            <div className="flex flex-col gap-3 pt-2">
              <span className="font-label text-[13px] font-semibold uppercase tracking-[0.75px] text-[#3A383A]">
                Select Size
              </span>
              <div className="flex flex-wrap items-center gap-3" role="radiogroup" aria-label="Garment size">
                {sizesList.map((size) => {
                  const active = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`min-w-[48px] h-11 px-4 rounded-sm font-label text-[13px] font-semibold transition-colors duration-150 ${
                        active
                          ? 'border-2 border-[#C288A4] bg-[#FFECF2] text-[#3A383A]'
                          : 'border border-[#E5E1E6] bg-[#F3F2F4] text-[#3A383A] hover:border-[#C288A4]'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-3">
              <button
                type="button"
                onClick={() => addToCart(productData._id, selectedSize)}
                className="px-10 py-3.5 rounded-sm bg-[#C288A4] hover:bg-[#A66A87] text-[#FFFFFF] font-label text-[13px] font-semibold uppercase tracking-[0.75px] transition-colors duration-150"
              >
                Add to Cart
              </button>
            </div>

            <div className="border-t border-[#E5E1E6] pt-5 mt-3 flex flex-col gap-1.5">
              <p className="font-body text-[13px] text-[#6E6A6F]">100% Original FOREVER. Atelier Quality.</p>
              <p className="font-body text-[13px] text-[#6E6A6F]">Cash on delivery is available on this product.</p>
              <p className="font-body text-[13px] text-[#6E6A6F]">Easy return and exchange policy within 7 days.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Description & Reviews Tabs */}
      <section className="max-w-[1360px] mx-auto px-5 md:px-8 lg:px-12 py-8">
        <div className="flex border-b border-[#E5E1E6]">
          <button
            type="button"
            onClick={() => setActiveTab('description')}
            className={`px-6 py-3 border-t border-x border-[#E5E1E6] font-label text-[12px] font-semibold uppercase tracking-[0.5px] ${
              activeTab === 'description'
                ? 'bg-[#FFFFFF] text-[#3A383A]'
                : 'bg-[#FAF8F9] text-[#6E6A6F]'
            }`}
          >
            Description
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('reviews')}
            className={`px-6 py-3 border-t border-r border-[#E5E1E6] font-label text-[12px] font-semibold uppercase tracking-[0.5px] ${
              activeTab === 'reviews'
                ? 'bg-[#FFFFFF] text-[#3A383A]'
                : 'bg-[#FAF8F9] text-[#6E6A6F]'
            }`}
          >
            Reviews (122)
          </button>
        </div>

        <div className="p-6 border-x border-b border-[#E5E1E6] bg-[#FFFFFF] flex flex-col gap-3">
          {activeTab === 'description' ? (
            <>
              <p className="font-body text-[14px] leading-[22px] text-[#6E6A6F] max-w-4xl">
                Designed in our New York studio, the {productData.name} balances refined proportions with breathable natural fibers for year-round versatility. Each garment undergoes multi-point inspection for stitch precision and lasting structure.
              </p>
              <p className="font-body text-[14px] leading-[22px] text-[#6E6A6F] max-w-4xl">
                Care instructions: Machine wash cold on gentle cycle with similar tones or dry clean for extended longevity. Steam lightly while damp.
              </p>
            </>
          ) : (
            <div className="flex flex-col gap-4 max-w-4xl">
              <div className="border-b border-[#E5E1E6] pb-3">
                <p className="text-[13px] font-semibold text-[#3A383A]">Camille R. — Verified Client</p>
                <p className="text-[13px] text-[#6E6A6F] mt-1">
                  &ldquo;The fabric weight is substantial and holds its tailored shape throughout the day. True to size.&rdquo;
                </p>
              </div>
              <div>
                <p className="text-[13px] font-semibold text-[#3A383A]">Marcus V. — Verified Client</p>
                <p className="text-[13px] text-[#6E6A6F] mt-1">
                  &ldquo;Clean finishing and thoughtful packaging. Arrived ahead of schedule.&rdquo;
                </p>
              </div>
            </div>
          )}
        </div>
      </section>

      <RelatedProducts
        category={productData.category}
        subCategory={productData.subCategory}
        currentId={productData._id}
      />
    </div>
  );
};

export default Product;
