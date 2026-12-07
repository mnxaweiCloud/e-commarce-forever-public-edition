import React, { useCallback, useEffect, useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';

const Orders = ({ token, backendUrl, currency }) => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchAllOrders = useCallback(async () => {
    if (!token) return;
    try {
      setLoading(true);
      const response = await axios.post(
        `${backendUrl}/api/order/list`,
        {},
        { headers: { token } }
      );
      if (response.data?.success) {
        setOrders(response.data.orders || []);
      } else {
        toast.error(response.data?.message || 'Unable to load orders.');
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Error loading orders.');
    } finally {
      setLoading(false);
    }
  }, [backendUrl, token]);

  useEffect(() => {
    fetchAllOrders();
  }, [fetchAllOrders]);

  const statusHandler = async (orderId, newStatus) => {
    try {
      const response = await axios.post(
        `${backendUrl}/api/order/status`,
        { orderId, status: newStatus },
        { headers: { token } }
      );

      if (response.data?.success) {
        toast.success('Order status updated.');
        setOrders((prev) =>
          prev.map((order) =>
            order._id === orderId ? { ...order, status: newStatus } : order
          )
        );
      } else {
        toast.error(response.data?.message || 'Failed to update status.');
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Error updating status.');
    }
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center justify-between gap-4">
        <h1 className="font-headline text-[26px] sm:text-[28px] font-medium text-[#3A383A]">
          Customer Orders
        </h1>
        <button
          type="button"
          onClick={fetchAllOrders}
          className="px-4 py-2 rounded-sm border border-[#E5E1E6] bg-[#FFFFFF] hover:border-[#C288A4] text-[12px] font-semibold uppercase tracking-[0.5px] text-[#3A383A]"
        >
          Refresh
        </button>
      </div>

      {loading ? (
        <div className="bg-[#FFFFFF] border border-[#E5E1E6] rounded-md p-8 text-center text-[14px] text-[#6E6A6F]">
          Loading customer orders...
        </div>
      ) : orders.length === 0 ? (
        <div className="bg-[#FFFFFF] border border-[#E5E1E6] rounded-md p-8 text-center text-[14px] text-[#6E6A6F]">
          No customer orders have been placed yet.
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {orders.map((order) => {
            const formattedDate = new Date(order.date).toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              year: 'numeric',
            });
            const addr = order.address || {};

            return (
              <div
                key={order._id}
                className="bg-[#FFFFFF] border border-[#E5E1E6] rounded-md p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 items-start gap-5"
              >
                {/* Parcel Icon */}
                <div className="lg:col-span-1 flex items-center justify-center w-12 h-12 rounded-sm bg-[#F3F2F4] border border-[#E5E1E6] shrink-0">
                  <img
                    src="/assets/parcel_icon.svg"
                    alt="Order parcel"
                    className="w-7 h-7 object-contain"
                  />
                </div>

                {/* Items & Customer Address */}
                <div className="lg:col-span-5 flex flex-col gap-1 text-[13px]">
                  {(order.items || []).map((item, idx) => (
                    <p key={idx} className="font-medium text-[#3A383A]">
                      {item.name} × {item.quantity}{' '}
                      <span className="text-[#6E6A6F]">({item.size})</span>
                    </p>
                  ))}
                  <p className="font-semibold text-[#3A383A] pt-2">
                    {addr.firstName} {addr.lastName}
                  </p>
                  <p className="text-[#6E6A6F]">
                    {[addr.street, addr.city, addr.state, addr.zipcode, addr.country]
                      .filter(Boolean)
                      .join(', ')}
                  </p>
                  {addr.phone && (
                    <p className="text-[#6E6A6F] tabular-nums">{addr.phone}</p>
                  )}
                </div>

                {/* Metadata */}
                <div className="lg:col-span-3 flex flex-col gap-1 text-[13px] text-[#6E6A6F]">
                  <p>
                    Items:{' '}
                    <span className="text-[#3A383A] tabular-nums">
                      {(order.items || []).length}
                    </span>
                  </p>
                  <p>
                    Method:{' '}
                    <span className="text-[#3A383A]">
                      {order.paymentMethod === 'COD'
                        ? 'Cash on Delivery'
                        : order.paymentMethod}
                    </span>
                  </p>
                  <p>
                    Payment:{' '}
                    <span
                      className={
                        order.payment
                          ? 'text-[#2F6F4E] font-semibold'
                          : 'text-[#3A383A]'
                      }
                    >
                      {order.payment ? 'Paid' : 'Pending'}
                    </span>
                  </p>
                  <p>
                    Date: <span className="text-[#3A383A] tabular-nums">{formattedDate}</span>
                  </p>
                </div>

                {/* Amount */}
                <div className="lg:col-span-1 font-title text-[15px] font-semibold text-[#3A383A] tabular-nums">
                  {currency}
                  {Number(order.amount).toFixed(2)}
                </div>

                {/* Status Selector */}
                <div className="lg:col-span-2">
                  <select
                    aria-label="Order status"
                    value={order.status}
                    onChange={(e) => statusHandler(order._id, e.target.value)}
                    className="w-full px-3 py-2 rounded-sm bg-[#F3F2F4] border border-[#E5E1E6] font-label text-[12px] font-semibold text-[#3A383A] focus:bg-[#FFFFFF] focus:border-[#C288A4] focus:outline-none"
                  >
                    <option value="Order Placed">Order Placed</option>
                    <option value="Out for Delivery">Out for Delivery</option>
                    <option value="Delivered">Delivered</option>
                  </select>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Orders;
