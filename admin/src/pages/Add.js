import React, { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';

const ALL_SIZES = ['S', 'M', 'L', 'XL'];

const Add = ({ token, backendUrl }) => {
  const [image1, setImage1] = useState(null);
  const [image2, setImage2] = useState(null);
  const [image3, setImage3] = useState(null);
  const [image4, setImage4] = useState(null);

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('Women');
  const [subCategory, setSubCategory] = useState('Topwear');
  const [bestseller, setBestseller] = useState(false);
  const [sizes, setSizes] = useState(['S', 'M', 'L']);
  const [submitting, setSubmitting] = useState(false);

  const toggleSize = (size) => {
    setSizes((prev) =>
      prev.includes(size) ? prev.filter((item) => item !== size) : [...prev, size]
    );
  };

  const onSubmitHandler = async (e) => {
    e.preventDefault();

    if (!image1 && !image2 && !image3 && !image4) {
      toast.error('Please upload at least one garment image.');
      return;
    }

    if (sizes.length === 0) {
      toast.error('Please select at least one garment size.');
      return;
    }

    try {
      setSubmitting(true);
      const formData = new FormData();
      formData.append('name', name);
      formData.append('description', description);
      formData.append('price', price);
      formData.append('category', category);
      formData.append('subCategory', subCategory);
      formData.append('bestseller', String(bestseller));
      formData.append('sizes', JSON.stringify(sizes));

      if (image1) formData.append('image1', image1);
      if (image2) formData.append('image2', image2);
      if (image3) formData.append('image3', image3);
      if (image4) formData.append('image4', image4);

      const response = await axios.post(`${backendUrl}/api/product/add`, formData, {
        headers: { token },
      });

      if (response.data?.success) {
        toast.success(response.data.message || 'Product added.');
        setName('');
        setDescription('');
        setPrice('');
        setBestseller(false);
        setSizes(['S', 'M', 'L']);
        setImage1(null);
        setImage2(null);
        setImage3(null);
        setImage4(null);
      } else {
        toast.error(response.data?.message || 'Could not add product.');
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Error uploading product.');
    } finally {
      setSubmitting(false);
    }
  };

  const slots = [
    { id: 'image1', file: image1, setter: setImage1 },
    { id: 'image2', file: image2, setter: setImage2 },
    { id: 'image3', file: image3, setter: setImage3 },
    { id: 'image4', file: image4, setter: setImage4 },
  ];

  return (
    <form
      onSubmit={onSubmitHandler}
      className="max-w-2xl bg-[#FFFFFF] border border-[#E5E1E6] rounded-md p-6 sm:p-8 flex flex-col gap-6"
    >
      <h1 className="font-headline text-[26px] sm:text-[28px] font-medium text-[#3A383A]">
        Add New Product
      </h1>

      {/* 4 Image Upload Slots */}
      <div className="flex flex-col gap-2">
        <span className="font-label text-[12px] font-semibold text-[#3A383A]">
          Upload Images
        </span>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {slots.map((slot, index) => (
            <label
              key={slot.id}
              htmlFor={slot.id}
              className={`aspect-[3/4] rounded-sm border border-dashed bg-[#F3F2F4] flex flex-col items-center justify-center cursor-pointer overflow-hidden transition-colors ${
                slot.file
                  ? 'border-[#C288A4]'
                  : 'border-[#E5E1E6] hover:border-[#C288A4]'
              }`}
            >
              <img
                src={slot.file ? URL.createObjectURL(slot.file) : '/assets/upload_area.png'}
                alt={`Upload slot ${index + 1}`}
                className={
                  slot.file ? 'w-full h-full object-cover' : 'w-16 h-16 object-contain opacity-85'
                }
              />
              <input
                id={slot.id}
                type="file"
                accept="image/*"
                hidden
                onChange={(e) => {
                  if (e.target.files?.[0]) {
                    slot.setter(e.target.files[0]);
                  }
                }}
              />
            </label>
          ))}
        </div>
      </div>

      {/* Product Name */}
      <label className="flex flex-col gap-1.5">
        <span className="font-label text-[12px] font-semibold text-[#3A383A]">
          Product Name
        </span>
        <input
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Bias-Cut Silk Midi Dress"
          className="px-3.5 py-2.5 rounded-sm bg-[#F3F2F4] border border-[#E5E1E6] text-[14px] text-[#3A383A] focus:bg-[#FFFFFF] focus:border-[#C288A4] focus:outline-none"
        />
      </label>

      {/* Product Description */}
      <label className="flex flex-col gap-1.5">
        <span className="font-label text-[12px] font-semibold text-[#3A383A]">
          Product Description
        </span>
        <textarea
          rows={3}
          required
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Cut on the bias from breathable mulberry silk with French seams..."
          className="px-3.5 py-2.5 rounded-sm bg-[#F3F2F4] border border-[#E5E1E6] text-[14px] text-[#3A383A] focus:bg-[#FFFFFF] focus:border-[#C288A4] focus:outline-none"
        />
      </label>

      {/* Category, Subcategory, Price */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <label className="flex flex-col gap-1.5">
          <span className="font-label text-[12px] font-semibold text-[#3A383A]">
            Category
          </span>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="px-3 py-2.5 rounded-sm bg-[#F3F2F4] border border-[#E5E1E6] text-[13px] text-[#3A383A] focus:bg-[#FFFFFF] focus:border-[#C288A4] focus:outline-none"
          >
            <option value="Women">Women</option>
            <option value="Men">Men</option>
            <option value="Kids">Kids</option>
          </select>
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="font-label text-[12px] font-semibold text-[#3A383A]">
            Subcategory
          </span>
          <select
            value={subCategory}
            onChange={(e) => setSubCategory(e.target.value)}
            className="px-3 py-2.5 rounded-sm bg-[#F3F2F4] border border-[#E5E1E6] text-[13px] text-[#3A383A] focus:bg-[#FFFFFF] focus:border-[#C288A4] focus:outline-none"
          >
            <option value="Topwear">Topwear</option>
            <option value="Bottomwear">Bottomwear</option>
            <option value="Winterwear">Winterwear</option>
          </select>
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="font-label text-[12px] font-semibold text-[#3A383A]">
            Price ($)
          </span>
          <input
            type="number"
            min="1"
            step="any"
            required
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="185"
            className="px-3.5 py-2.5 rounded-sm bg-[#F3F2F4] border border-[#E5E1E6] text-[14px] text-[#3A383A] tabular-nums focus:bg-[#FFFFFF] focus:border-[#C288A4] focus:outline-none"
          />
        </label>
      </div>

      {/* Size Toggles */}
      <div className="flex flex-col gap-2">
        <span className="font-label text-[12px] font-semibold text-[#3A383A]">
          Product Sizes
        </span>
        <div className="flex flex-wrap items-center gap-2.5">
          {ALL_SIZES.map((size) => {
            const active = sizes.includes(size);
            return (
              <button
                key={size}
                type="button"
                onClick={() => toggleSize(size)}
                className={`px-4 py-2 rounded-sm font-label text-[12px] font-semibold transition-colors ${
                  active
                    ? 'border-2 border-[#C288A4] bg-[#FFECF2] text-[#3A383A]'
                    : 'border border-[#E5E1E6] bg-[#F3F2F4] text-[#6E6A6F] hover:border-[#C288A4]'
                }`}
              >
                {size}
              </button>
            );
          })}
        </div>
      </div>

      {/* Bestseller Checkbox */}
      <label className="inline-flex items-center gap-2.5 cursor-pointer w-fit select-none">
        <input
          type="checkbox"
          checked={bestseller}
          onChange={(e) => setBestseller(e.target.checked)}
          className="w-4 h-4 rounded-sm border-[#E5E1E6] accent-[#C288A4]"
        />
        <span className="font-body text-[14px] text-[#3A383A]">Add to Best Sellers</span>
      </label>

      <div>
        <button
          type="submit"
          disabled={submitting}
          className="px-10 py-3 rounded-sm bg-[#C288A4] hover:bg-[#A66A87] disabled:opacity-60 text-[#FFFFFF] font-label text-[13px] font-semibold uppercase tracking-[0.75px] transition-colors"
        >
          {submitting ? 'Adding...' : 'Add Product'}
        </button>
      </div>
    </form>
  );
};

export default Add;
