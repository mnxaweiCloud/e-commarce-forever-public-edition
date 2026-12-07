import React, { useContext, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { ShopContext } from '../context/ShopContext';
import Title from '../components/Title';
import CartTotal from '../components/CartTotal';
import { getFallbackAssetPath, resolveProductImage } from '../utils/imageUrl';

const Cart = () => {
  const {
    products,
    currency,
    cartItems,
    updateQuantity,
    navigate,
    backendUrl,
    token,
  } = useContext(ShopContext);

  const cartEntries = useMemo(() => {
    const entries = [];
    for (const itemId of Object.keys(cartItems)) {
      const sizes = cartItems[itemId] || {};
      const product = products.find((p) => p._id === itemId);
      if (!product) continue;
      for (const size of Object.keys(sizes)) {
        const quantity = Number(sizes[size]) || 0;
        if (quantity > 0) {
          entries.push({
            _id: itemId,
            size,
            quantity,
            product,
          });
        }
      }
    }
    return entries;
  }, [cartItems, products]);

  const handleCheckout = () => {
    if (cartEntries.length === 0) {
      toast.error('Your shopping bag is empty.');
      return;
    }
    if (!token) {
      toast.info('Please sign in to proceed with checkout.');
      navigate('/login');
      return;
    }
    navigate('/place-order');
  };

  return (
    <section className="max-w-[1360px] mx-auto px-5 md:px-8 lg:px-12 py-10">
      <div className="mb-8">
        <Title text1="YOUR" text2="CART" />
      </div>

      {cartEntries.length === 0 ? (
        <div className="border border-[#E5E1E6] bg-[#FAF8F9] rounded-md py-16 px-6 text-center flex flex-col items-center gap-4">
          <p className="font-headline text-[24px] text-[#3A383A]">Your shopping bag is empty</p>
          <p className="text-[14px] text-[#6E6A6F] max-w-md">
            Explore our latest arrivals and tailored atelier essentials to begin curating your wardrobe.
          </p>
          <Link
            to="/collection"
            className="mt-2 px-8 py-3 rounded-sm bg-[#C288A4] hover:bg-[#A66A87] text-[#FFFFFF] font-label text-[13px] font-semibold uppercase tracking-[0.75px] transition-colors"
          >
            Explore Collection
          </Link>
        </div>
      ) : (
        <>
          <div className="border-t border-[#E5E1E6] divide-y divide-[#E5E1E6]">
            {cartEntries.map(({ _id, size, quantity, product }) => {
              const firstImg = product.image?.[0] || '/assets/p_img1.png';
              return (
                <div
                  key={`${_id}-${size}`}
                  className="py-5 grid grid-cols-12 items-center gap-4"
                >
                  <div className="col-span-12 sm:col-span-6 flex items-center gap-4 sm:gap-5">
                    <Link
                      to={`/product/${_id}`}
                      className="w-20 aspect-[3/4] bg-[#F3F2F4] rounded-sm overflow-hidden shrink-0 border border-[#E5E1E6]"
                    >
                      <img
                        src={resolveProductImage(firstImg, backendUrl)}
                        alt={product.name}
                        onError={(e) => {
                          if (!e.currentTarget.dataset.fallbackApplied) {
                            e.currentTarget.dataset.fallbackApplied = 'true';
                            e.currentTarget.src = getFallbackAssetPath(firstImg);
                          }
                        }}
                        className="w-full h-full object-cover"
                      />
                    </Link>

                    <div className="flex flex-col gap-2">
                      <Link
                        to={`/product/${_id}`}
                        className="font-title text-[15px] font-semibold text-[#3A383A] hover:text-[#A66A87]"
                      >
                        {product.name}
                      </Link>
                      <div className="flex items-center gap-4">
                        <span className="font-body text-[14px] text-[#3A383A] tabular-nums">
                          {currency}
                          {Number(product.price).toFixed(2)}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-sm bg-[#F3F2F4] border border-[#E5E1E6] font-label text-[11px] font-semibold text-[#3A383A]">
                          {size}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Quantity Stepper */}
                  <div className="col-span-8 sm:col-span-4 flex sm:justify-center">
                    <div className="inline-flex items-center border border-[#E5E1E6] rounded-sm bg-[#FFFFFF]">
                      <button
                        type="button"
                        aria-label="Decrease quantity"
                        onClick={() => updateQuantity(_id, size, quantity - 1)}
                        className="w-9 h-9 inline-flex items-center justify-center text-[#3A383A] hover:bg-[#F3F2F4]"
                      >
                        -
                      </button>
                      <input
                        type="number"
                        min={1}
                        aria-label="Item quantity"
                        value={quantity}
                        onChange={(e) => {
                          const val = Number(e.target.value);
                          if (val >= 1) updateQuantity(_id, size, val);
                        }}
                        className="w-12 text-center font-body text-[14px] tabular-nums bg-transparent focus:outline-none"
                      />
                      <button
                        type="button"
                        aria-label="Increase quantity"
                        onClick={() => updateQuantity(_id, size, quantity + 1)}
                        className="w-9 h-9 inline-flex items-center justify-center text-[#3A383A] hover:bg-[#F3F2F4]"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Remove Button */}
                  <div className="col-span-4 sm:col-span-2 flex justify-end">
                    <button
                      type="button"
                      onClick={() => updateQuantity(_id, size, 0)}
                      aria-label={`Remove ${product.name}`}
                      className="w-10 h-10 inline-flex items-center justify-center rounded-full hover:bg-[#F3F2F4] transition-colors"
                    >
                      <img src="/assets/bin_icon.png" alt="Remove" className="w-4 h-4 object-contain" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Cart Totals Card */}
          <div className="flex justify-end mt-12">
            <div className="w-full max-w-md p-6 rounded-md bg-[#FAF8F9] border border-[#E5E1E6] flex flex-col gap-5">
              <div className="border-b border-[#E5E1E6] pb-3">
                <Title text1="CART" text2="TOTALS" />
              </div>

              <CartTotal />

              <button
                type="button"
                onClick={handleCheckout}
                className="w-full py-3.5 rounded-sm bg-[#C288A4] hover:bg-[#A66A87] text-[#FFFFFF] font-label text-[13px] font-semibold uppercase tracking-[0.75px] transition-colors"
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        </>
      )}
    </section>
  );
};

export default Cart;
