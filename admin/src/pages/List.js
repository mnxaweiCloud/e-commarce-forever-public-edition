import React, { useCallback, useEffect, useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { getFallbackAssetPath, resolveProductImage } from '../utils/imageUrl';

const List = ({ token, backendUrl, currency }) => {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchList = useCallback(async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${backendUrl}/api/product/list`);
      if (response.data?.success) {
        setList(response.data.products || []);
      } else {
        toast.error(response.data?.message || 'Unable to load products.');
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Error fetching product list.');
    } finally {
      setLoading(false);
    }
  }, [backendUrl]);

  useEffect(() => {
    fetchList();
  }, [fetchList]);

  const removeProduct = async (id) => {
    try {
      const response = await axios.post(
        `${backendUrl}/api/product/remove`,
        { id },
        { headers: { token } }
      );
      if (response.data?.success) {
        toast.success(response.data.message || 'Product removed.');
        setList((prev) => prev.filter((item) => item._id !== id));
      } else {
        toast.error(response.data?.message || 'Failed to remove product.');
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Error removing product.');
    }
  };

  return (
    <div className="bg-[#FFFFFF] border border-[#E5E1E6] rounded-md p-5 sm:p-6 flex flex-col gap-5">
      <div className="flex items-center justify-between gap-4">
        <h1 className="font-headline text-[26px] sm:text-[28px] font-medium text-[#3A383A]">
          All Products List
        </h1>
        <span className="text-[13px] text-[#6E6A6F] tabular-nums">{list.length} garments</span>
      </div>

      {loading ? (
        <p className="text-[14px] text-[#6E6A6F] py-8 text-center">Loading catalog...</p>
      ) : list.length === 0 ? (
        <p className="text-[14px] text-[#6E6A6F] py-8 text-center">
          No products in catalog yet.
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#F3F2F4] border border-[#E5E1E6] font-label text-[12px] font-semibold uppercase tracking-[0.5px] text-[#3A383A]">
                <th className="py-3 px-4">Image</th>
                <th className="py-3 px-4">Name</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Price</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E1E6] text-[14px]">
              {list.map((item) => {
                const firstImg = item.image?.[0] || '/assets/p_img1.png';
                return (
                  <tr key={item._id} className="hover:bg-[#FAF8F9] transition-colors">
                    <td className="py-3 px-4">
                      <img
                        src={resolveProductImage(firstImg, backendUrl)}
                        alt={item.name}
                        onError={(e) => {
                          if (!e.currentTarget.dataset.fallbackApplied) {
                            e.currentTarget.dataset.fallbackApplied = 'true';
                            e.currentTarget.src = getFallbackAssetPath(firstImg);
                          }
                        }}
                        className="w-12 aspect-[3/4] object-cover rounded-sm bg-[#F3F2F4] border border-[#E5E1E6]"
                      />
                    </td>
                    <td className="py-3 px-4 font-medium text-[#3A383A]">
                      <div>{item.name}</div>
                      {item.bestseller && (
                        <span className="inline-block mt-1 px-2 py-0.5 rounded-full bg-[#FFECF2] border border-[#C288A4] text-[10px] font-semibold uppercase text-[#3A383A]">
                          Best Seller
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-[#6E6A6F]">
                      {item.category} · {item.subCategory}
                    </td>
                    <td className="py-3 px-4 tabular-nums font-medium text-[#3A383A]">
                      {currency}
                      {Number(item.price).toFixed(2)}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button
                        type="button"
                        onClick={() => removeProduct(item._id)}
                        aria-label={`Delete ${item.name}`}
                        className="px-3 py-1.5 rounded-sm border border-[#E5E1E6] text-[12px] font-semibold text-[#3A383A] hover:border-[#BA1A1A] hover:text-[#BA1A1A] hover:bg-[#FAF8F9] transition-colors"
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default List;
