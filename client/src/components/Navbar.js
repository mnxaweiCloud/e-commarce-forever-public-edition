import React, { useContext, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);

  const {
    setShowSearch,
    getCartCount,
    navigate,
    token,
    user,
    logout,
    adminUrl,
  } = useContext(ShopContext);

  const navLinkClass = ({ isActive }) =>
    `relative py-1 font-label text-[12px] font-semibold uppercase tracking-[0.5px] transition-colors duration-150 ${
      isActive
        ? 'text-[#3A383A] border-b-2 border-[#C288A4]'
        : 'text-[#6E6A6F] hover:text-[#3A383A]'
    }`;

  const handleSearchClick = () => {
    setShowSearch(true);
    navigate('/collection');
  };

  return (
    <header className="sticky top-0 z-30 bg-[#FFFFFF] border-b border-[#E5E1E6]">
      <div className="max-w-[1360px] mx-auto px-5 md:px-8 lg:px-12 h-20 flex items-center justify-between gap-6">
        {/* Brand Wordmark */}
        <Link
          to="/"
          className="inline-flex items-baseline gap-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3A383A] rounded-sm"
        >
          <span className="font-title text-[20px] font-semibold tracking-[0.2em] text-[#3A383A] uppercase">
            FOREVER
          </span>
          <span className="w-2 h-2 rounded-full bg-[#C288A4] inline-block" aria-hidden="true" />
        </Link>

        {/* Desktop Primary Navigation */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8">
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/collection" className={navLinkClass}>
            Collection
          </NavLink>
          <NavLink to="/about" className={navLinkClass}>
            About
          </NavLink>
          <NavLink to="/contact" className={navLinkClass}>
            Contact
          </NavLink>
          <a
            href={adminUrl}
            target="_blank"
            rel="noreferrer"
            className="px-3 py-1 rounded-full border border-[#E5E1E6] font-label text-[11px] font-medium uppercase tracking-[0.5px] text-[#6E6A6F] hover:border-[#C288A4] hover:text-[#3A383A] transition-colors duration-150"
          >
            Admin
          </a>
        </nav>

        {/* Action Icons */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={handleSearchClick}
            aria-label="Search collection"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full text-[#3A383A] hover:bg-[#F3F2F4] transition-colors duration-150"
          >
            <img src="/assets/search_icon.png" alt="" className="w-5 h-5 object-contain" />
          </button>

          {/* Profile Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => token && setProfileMenuOpen(true)}
            onMouseLeave={() => setProfileMenuOpen(false)}
          >
            <button
              type="button"
              onClick={() => {
                if (!token) {
                  navigate('/login');
                } else {
                  setProfileMenuOpen((prev) => !prev);
                }
              }}
              aria-label={token ? 'Account menu' : 'Sign in'}
              className="inline-flex items-center justify-center w-10 h-10 rounded-full text-[#3A383A] hover:bg-[#F3F2F4] transition-colors duration-150"
            >
              <img src="/assets/profile_icon.png" alt="" className="w-5 h-5 object-contain" />
            </button>

            {token && profileMenuOpen && (
              <div className="absolute right-0 top-10 pt-2 w-48 z-40">
                <div className="bg-[#FAF8F9] border border-[#E5E1E6] rounded-md py-2 shadow-sm flex flex-col">
                  {user?.name && (
                    <div className="px-4 py-2 border-b border-[#E5E1E6]">
                      <p className="text-[12px] font-semibold text-[#3A383A] truncate">{user.name}</p>
                      <p className="text-[11px] text-[#6E6A6F] truncate">{user.email}</p>
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setProfileMenuOpen(false);
                      navigate('/orders');
                    }}
                    className="text-left px-4 py-2 text-[13px] text-[#6E6A6F] hover:text-[#3A383A] hover:bg-[#F3F2F4] transition-colors"
                  >
                    Orders
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setProfileMenuOpen(false);
                      navigate('/cart');
                    }}
                    className="text-left px-4 py-2 text-[13px] text-[#6E6A6F] hover:text-[#3A383A] hover:bg-[#F3F2F4] transition-colors"
                  >
                    Shopping Bag
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setProfileMenuOpen(false);
                      logout();
                    }}
                    className="text-left px-4 py-2 text-[13px] text-[#BA1A1A] hover:bg-[#F3F2F4] transition-colors"
                  >
                    Logout
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Cart Badge */}
          <Link
            to="/cart"
            aria-label={`Shopping bag with ${getCartCount()} items`}
            className="relative inline-flex items-center justify-center w-10 h-10 rounded-full text-[#3A383A] hover:bg-[#F3F2F4] transition-colors duration-150"
          >
            <img src="/assets/cart_icon.png" alt="" className="w-5 h-5 object-contain" />
            <span className="absolute top-1 right-0.5 inline-flex items-center justify-center min-w-[16px] h-4 px-1 rounded-full bg-[#C288A4] text-[#FFFFFF] font-label text-[10px] font-semibold tabular-nums">
              {getCartCount()}
            </span>
          </Link>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open navigation menu"
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full text-[#3A383A] hover:bg-[#F3F2F4]"
          >
            <img src="/assets/menu_icon.png" alt="" className="w-5 h-5 object-contain" />
          </button>
        </div>
      </div>

      {/* Mobile Slide-Out Drawer */}
      <div
        className={`fixed inset-0 z-50 md:hidden transition-opacity duration-200 ${
          mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          className="absolute inset-0 bg-[#3A383A]/30"
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />
        <aside
          className={`absolute top-0 right-0 bottom-0 w-72 bg-[#FFFFFF] border-l border-[#E5E1E6] flex flex-col transition-transform duration-300 ${
            mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex items-center justify-between px-5 h-16 border-b border-[#E5E1E6]">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center gap-3 text-[13px] font-semibold uppercase tracking-[0.5px] text-[#3A383A]"
            >
              <img src="/assets/dropdown_icon.png" alt="" className="h-3.5 rotate-180 object-contain" />
              Back
            </button>
            <span className="font-title text-[16px] font-semibold tracking-widest uppercase text-[#3A383A]">
              FOREVER<span className="text-[#C288A4]">.</span>
            </span>
          </div>

          <nav className="flex flex-col divide-y divide-[#E5E1E6]">
            {[
              { to: '/', label: 'Home' },
              { to: '/collection', label: 'Collection' },
              { to: '/about', label: 'About' },
              { to: '/contact', label: 'Contact' },
              { to: '/orders', label: 'My Orders' },
              { to: '/cart', label: 'Shopping Bag' },
            ].map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `px-6 py-4 text-[13px] font-semibold uppercase tracking-[0.5px] transition-colors ${
                    isActive
                      ? 'bg-[#C288A4] text-[#FFFFFF]'
                      : 'text-[#3A383A] hover:bg-[#FAF8F9]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <a
              href={adminUrl}
              target="_blank"
              rel="noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="px-6 py-4 text-[13px] font-semibold uppercase tracking-[0.5px] text-[#6E6A6F] hover:bg-[#FAF8F9]"
            >
              Admin Panel
            </a>
          </nav>

          <div className="mt-auto p-5 border-t border-[#E5E1E6]">
            {token ? (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  logout();
                }}
                className="w-full py-3 rounded-sm bg-[#3A383A] hover:bg-[#A66A87] text-[#FFFFFF] text-[12px] font-semibold uppercase tracking-[0.75px]"
              >
                Logout
              </button>
            ) : (
              <Link
                to="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-center w-full py-3 rounded-sm bg-[#C288A4] hover:bg-[#A66A87] text-[#FFFFFF] text-[12px] font-semibold uppercase tracking-[0.75px]"
              >
                Sign In / Register
              </Link>
            )}
          </div>
        </aside>
      </div>
    </header>
  );
};

export default Navbar;
