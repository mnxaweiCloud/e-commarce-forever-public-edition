import React, { useContext, useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { ShopContext } from '../context/ShopContext';
import Title from '../components/Title';
import CartTotal from '../components/CartTotal';

const PlaceOrder = () => {
  const {
    navigate,
    backendUrl,
    token,
    cartItems,
    setCartItems,
    getCartAmount,
    delivery_fee,
    products,
    getUserOrders,
  } = useContext(ShopContext);

  const [method, setMethod] = useState('cod');
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    street: '',
    city: '',
    state: '',
    zipcode: '',
    country: '',
    phone: '',
  });

  const onChangeHandler = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    if (!token) {
      toast.error('Please sign in to place your order.');
      navigate('/login');
      return;
    }

    const orderItems = [];
    for (const itemId of Object.keys(cartItems)) {
      const sizes = cartItems[itemId] || {};
      const product = products.find((p) => p._id === itemId);
      if (!product) continue;
      for (const size of Object.keys(sizes)) {
        const qty = Number(sizes[size]) || 0;
        if (qty > 0) {
          orderItems.push({
            _id: product._id,
            name: product.name,
            price: product.price,
            image: product.image,
            size,
            quantity: qty,
          });
        }
      }
    }

    if (orderItems.length === 0) {
      toast.error('Your shopping bag is empty.');
      navigate('/collection');
      return;
    }

    const orderPayload = {
      address: formData,
      items: orderItems,
      amount: getCartAmount() + delivery_fee,
    };

    try {
      setSubmitting(true);
      let endpoint = '/api/order/place';
      if (method === 'stripe') endpoint = '/api/order/stripe';
      if (method === 'razorpay') endpoint = '/api/order/razorpay';

      const response = await axios.post(`${backendUrl}${endpoint}`, orderPayload, {
        headers: { token },
      });

      if (response.data?.success) {
        setCartItems({});
        localStorage.removeItem('forever_guest_cart');
        await getUserOrders(token);
        toast.success(response.data.message || 'Order placed successfully.');
        navigate('/orders');
      } else {
        toast.error(response.data?.message || 'Could not place order.');
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Order placement failed.');
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    'w-full px-3.5 py-2.5 rounded-sm bg-[#F3F2F4] border border-[#E5E1E6] text-[14px] text-[#3A383A] placeholder:text-[#6E6A6F] focus:bg-[#FFFFFF] focus:border-[#C288A4] focus:outline-none';

  return (
    <section className="max-w-[1360px] mx-auto px-5 md:px-8 lg:px-12 py-10">
      <form onSubmit={onSubmitHandler} className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left: Delivery Information */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          <div className="mb-2">
            <Title text1="DELIVERY" text2="INFORMATION" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              required
              name="firstName"
              value={formData.firstName}
              onChange={onChangeHandler}
              type="text"
              placeholder="First name"
              className={inputClass}
            />
            <input
              required
              name="lastName"
              value={formData.lastName}
              onChange={onChangeHandler}
              type="text"
              placeholder="Last name"
              className={inputClass}
            />
          </div>

          <input
            required
            name="email"
            value={formData.email}
            onChange={onChangeHandler}
            type="email"
            placeholder="Email address"
            className={inputClass}
          />

          <input
            required
            name="street"
            value={formData.street}
            onChange={onChangeHandler}
            type="text"
            placeholder="Street address"
            className={inputClass}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              required
              name="city"
              value={formData.city}
              onChange={onChangeHandler}
              type="text"
              placeholder="City"
              className={inputClass}
            />
            <input
              required
              name="state"
              value={formData.state}
              onChange={onChangeHandler}
              type="text"
              placeholder="State / Region"
              className={inputClass}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              required
              name="zipcode"
              value={formData.zipcode}
              onChange={onChangeHandler}
              type="text"
              placeholder="Zip code"
              className={inputClass}
            />
            <input
              required
              name="country"
              value={formData.country}
              onChange={onChangeHandler}
              type="text"
              placeholder="Country"
              className={inputClass}
            />
          </div>

          <input
            required
            name="phone"
            value={formData.phone}
            onChange={onChangeHandler}
            type="tel"
            placeholder="Phone number"
            className={inputClass}
          />
        </div>

        {/* Right: Totals + Payment Selector */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="p-6 rounded-md bg-[#FAF8F9] border border-[#E5E1E6] flex flex-col gap-4">
            <div className="border-b border-[#E5E1E6] pb-3">
              <Title text1="CART" text2="TOTALS" />
            </div>
            <CartTotal />
          </div>

          <div className="flex flex-col gap-3">
            <div className="inline-flex items-center gap-3">
              <h3 className="font-label text-[13px] font-semibold uppercase tracking-[0.75px] text-[#3A383A]">
                Payment Method
              </h3>
              <span className="w-8 h-0.5 bg-[#C288A4] inline-block" aria-hidden="true" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {/* Stripe */}
              <button
                type="button"
                onClick={() => setMethod('stripe')}
                className={`flex items-center gap-2.5 px-3.5 py-3 rounded-sm bg-[#FFFFFF] transition-colors ${
                  method === 'stripe'
                    ? 'border-2 border-[#C288A4]'
                    : 'border border-[#E5E1E6] hover:border-[#C288A4]'
                }`}
              >
                <span
                  className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center shrink-0 ${
                    method === 'stripe' ? 'border-[#C288A4] bg-[#C288A4]' : 'border-[#E5E1E6]'
                  }`}
                />
                <img src="/assets/stripe_logo.png" alt="Stripe" className="h-4 object-contain" />
              </button>

              {/* Razorpay */}
              <button
                type="button"
                onClick={() => setMethod('razorpay')}
                className={`flex items-center gap-2.5 px-3.5 py-3 rounded-sm bg-[#FFFFFF] transition-colors ${
                  method === 'razorpay'
                    ? 'border-2 border-[#C288A4]'
                    : 'border border-[#E5E1E6] hover:border-[#C288A4]'
                }`}
              >
                <span
                  className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center shrink-0 ${
                    method === 'razorpay' ? 'border-[#C288A4] bg-[#C288A4]' : 'border-[#E5E1E6]'
                  }`}
                />
                <img src="/assets/razorpay_logo.png" alt="Razorpay" className="h-4 object-contain" />
              </button>

              {/* Cash on Delivery */}
              <button
                type="button"
                onClick={() => setMethod('cod')}
                className={`flex items-center gap-2.5 px-3.5 py-3 rounded-sm bg-[#FFFFFF] transition-colors ${
                  method === 'cod'
                    ? 'border-2 border-[#C288A4]'
                    : 'border border-[#E5E1E6] hover:border-[#C288A4]'
                }`}
              >
                <span
                  className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center shrink-0 ${
                    method === 'cod' ? 'border-[#C288A4] bg-[#C288A4]' : 'border-[#E5E1E6]'
                  }`}
                />
                <span className="font-label text-[11px] font-semibold uppercase text-[#3A383A] whitespace-nowrap">
                  Cash on Delivery
                </span>
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3.5 rounded-sm bg-[#C288A4] hover:bg-[#A66A87] disabled:opacity-60 text-[#FFFFFF] font-label text-[13px] font-semibold uppercase tracking-[0.75px] transition-colors"
          >
            {submitting ? 'Processing Order...' : 'Place Order'}
          </button>
        </div>
      </form>
    </section>
  );
};

export default PlaceOrder;
