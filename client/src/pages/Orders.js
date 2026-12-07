import React, { useContext, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { ShopContext } from '../context/ShopContext';
import Title from '../components/Title';
import { getFallbackAssetPath, resolveProductImage } from '../utils/imageUrl';

const Orders = () => {
  const { backendUrl, token, currency, orders, getUserOrders } = useContext(ShopContext);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    if (token) {
      getUserOrders(token);
    }
  }, [token, getUserOrders]);

  const handleTrackOrder = async (orderStatus) => {
    setRefreshing(true);
    await getUserOrders(token);
    setRefreshing(false);
    toast.info(`Current order status: ${orderStatus}`);
  };

  if (!token) {
    return (
      <section className="max-w-[1360px] mx-auto px-5 md:px-8 lg:px-12 py-16 text-center">
        <div className="max-w-md mx-auto border border-[#E5E1E6] bg-[#FAF8F9] rounded-md p-8 flex flex-col items-center gap-4">
          <Title text1="MY" text2="ORDERS" />
          <p className="text-[14px] text-[#6E6A6F]">
            Please sign in to view your FOREVER. order history and live delivery status.
          </p>
          <Link
            to="/login"
            className="px-8 py-3 rounded-sm bg-[#C288A4] hover:bg-[#A66A87] text-[#FFFFFF] font-label text-[13px] font-semibold uppercase tracking-[0.75px]"
          >
            Sign In
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="max-w-[1360px] mx-auto px-5 md:px-8 lg:px-12 py-10">
      <div className="mb-8 flex items-center justify-between gap-4">
        <Title text1="MY" text2="ORDERS" />
        <button
          type="button"
          onClick={async () => {
            setRefreshing(true);
            await getUserOrders(token);
            setRefreshing(false);
            toast.success('Order statuses refreshed.');
          }}
          className="px-4 py-2 rounded-sm border border-[#E5E1E6] bg-[#FAF8F9] hover:border-[#C288A4] text-[12px] font-semibold uppercase tracking-[0.5px] text-[#3A383A]"
        >
          {refreshing ? 'Refreshing...' : 'Refresh All'}
        </button>
      </div>

      {orders.length === 0 ? (
        <div className="border border-[#E5E1E6] bg-[#FAF8F9] rounded-md py-16 px-6 text-center flex flex-col items-center gap-4">
          <p className="font-headline text-[24px] text-[#3A383A]">No orders placed yet</p>
          <p className="text-[14px] text-[#6E6A6F]">
            Once you complete an order, it will appear here with real-time fulfillment updates.
          </p>
          <Link
            to="/collection"
            className="px-8 py-3 rounded-sm bg-[#C288A4] hover:bg-[#A66A87] text-[#FFFFFF] font-label text-[13px] font-semibold uppercase tracking-[0.75px]"
          >
            Explore Collection
          </Link>
        </div>
      ) : (
        <div className="border-t border-[#E5E1E6] divide-y divide-[#E5E1E6]">
          {orders.map((order) => {
            const formattedDate = new Date(order.date).toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              year: 'numeric',
            });

            return (order.items || []).map((item, idx) => {
              const firstImg = Array.isArray(item.image) ? item.image[0] : item.image;
              return (
                <div
                  key={`${order._id}-${item._id || idx}-${item.size}`}
                  className="py-6 grid grid-cols-1 md:grid-cols-12 items-center gap-4"
                >
                  <div className="md:col-span-6 flex items-start gap-5">
                    <div className="w-20 aspect-[3/4] bg-[#F3F2F4] rounded-sm overflow-hidden shrink-0 border border-[#E5E1E6]">
                      <img
                        src={resolveProductImage(firstImg, backendUrl)}
                        alt={item.name}
                        onError={(e) => {
                          if (!e.currentTarget.dataset.fallbackApplied) {
                            e.currentTarget.dataset.fallbackApplied = 'true';
                            e.currentTarget.src = getFallbackAssetPath(firstImg);
                          }
                        }}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <h3 className="font-title text-[15px] font-semibold text-[#3A383A]">
                        {item.name}
                      </h3>
                      <div className="flex flex-wrap items-center gap-4 text-[13px] text-[#3A383A]">
                        <span className="tabular-nums font-medium">
                          {currency}
                          {Number(item.price).toFixed(2)}
                        </span>
                        <span>Quantity: {item.quantity}</span>
                        <span>Size: {item.size}</span>
                      </div>
                      <p className="font-body text-[13px] text-[#6E6A6F]">
                        Date: <span className="text-[#3A383A] tabular-nums">{formattedDate}</span>
                      </p>
                      <p className="font-body text-[13px] text-[#6E6A6F]">
                        Payment:{' '}
                        <span className="text-[#3A383A]">
                          {order.paymentMethod === 'COD' ? 'Cash on Delivery' : order.paymentMethod}
                        </span>
                      </p>
                    </div>
                  </div>

                  <div className="md:col-span-3 flex items-center gap-2.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#2F6F4E] inline-block shrink-0" aria-hidden="true" />
                    <span className="font-body text-[14px] font-medium text-[#2F6F4E]">
                      {order.status}
                    </span>
                  </div>

                  <div className="md:col-span-3 flex md:justify-end">
                    <button
                      type="button"
                      onClick={() => handleTrackOrder(order.status)}
                      className="px-5 py-2.5 rounded-sm border border-[#E5E1E6] bg-[#FFFFFF] hover:border-[#C288A4] font-label text-[12px] font-semibold uppercase tracking-[0.5px] text-[#3A383A] transition-colors whitespace-nowrap"
                    >
                      Track Order
                    </button>
                  </div>
                </div>
              );
            });
          })}
        </div>
      )}
    </section>
  );
};

export default Orders;
