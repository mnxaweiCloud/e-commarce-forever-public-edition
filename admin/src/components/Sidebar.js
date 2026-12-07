import React from 'react';
import { NavLink } from 'react-router-dom';

const Sidebar = () => {
  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-3 border-y border-l rounded-l-sm font-label text-[13px] font-semibold transition-colors ${
      isActive
        ? 'border-[#C288A4] bg-[#FFECF2] text-[#3A383A]'
        : 'border-[#E5E1E6] bg-[#FFFFFF] text-[#6E6A6F] hover:text-[#3A383A]'
    }`;

  return (
    <aside className="w-full md:w-60 shrink-0 bg-[#FFFFFF] border-b md:border-b-0 md:border-r border-[#E5E1E6] p-4 md:pt-6 md:pl-6 md:pr-0 flex md:flex-col gap-3 overflow-x-auto">
      <NavLink to="/add" className={linkClass}>
        <img src="/assets/add_icon.png" alt="" className="w-5 h-5 object-contain shrink-0" />
        <span className="whitespace-nowrap">Add Items</span>
      </NavLink>

      <NavLink to="/list" className={linkClass}>
        <img src="/assets/order_icon.png" alt="" className="w-5 h-5 object-contain shrink-0" />
        <span className="whitespace-nowrap">List Items</span>
      </NavLink>

      <NavLink to="/orders" className={linkClass}>
        <img src="/assets/order_icon.png" alt="" className="w-5 h-5 object-contain shrink-0" />
        <span className="whitespace-nowrap">Orders</span>
      </NavLink>
    </aside>
  );
};

export default Sidebar;
