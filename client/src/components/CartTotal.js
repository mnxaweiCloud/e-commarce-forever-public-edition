import React, { useContext } from 'react';
import { ShopContext } from '../context/ShopContext';

const CartTotal = () => {
  const { currency, delivery_fee, getCartAmount } = useContext(ShopContext);
  const subtotal = getCartAmount();
  const shipping = subtotal === 0 ? 0 : delivery_fee;
  const total = subtotal + shipping;

  return (
    <div className="flex flex-col gap-3 text-[14px]">
      <div className="flex items-center justify-between">
        <span className="text-[#6E6A6F]">Subtotal</span>
        <span className="text-[#3A383A] tabular-nums">
          {currency}
          {subtotal.toFixed(2)}
        </span>
      </div>
      <div className="flex items-center justify-between border-t border-[#E5E1E6] pt-3">
        <span className="text-[#6E6A6F]">Shipping Fee</span>
        <span className="text-[#3A383A] tabular-nums">
          {currency}
          {shipping.toFixed(2)}
        </span>
      </div>
      <div className="flex items-center justify-between border-t border-[#E5E1E6] pt-3 font-semibold">
        <span className="font-title text-[15px] text-[#3A383A]">Total</span>
        <span className="font-title text-[15px] text-[#3A383A] tabular-nums">
          {currency}
          {total.toFixed(2)}
        </span>
      </div>
    </div>
  );
};

export default CartTotal;
