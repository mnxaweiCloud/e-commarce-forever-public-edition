import React, { createContext, useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';

export const ShopContext = createContext();

const ShopContextProvider = ({ children }) => {
  const currency = '$';
  const delivery_fee = 10;
  const backendUrl = process.env.REACT_APP_BACKEND_URL || 'http://localhost:5000';
  const adminUrl = process.env.REACT_APP_ADMIN_URL || 'http://localhost:3001';

  const [products, setProducts] = useState([]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [search, setSearch] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = localStorage.getItem('forever_guest_cart');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });
  const [token, setTokenState] = useState(() => localStorage.getItem('forever_token') || '');
  const [user, setUserState] = useState(() => {
    try {
      const saved = localStorage.getItem('forever_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [orders, setOrders] = useState([]);

  const navigate = useNavigate();

  const setToken = useCallback((newToken) => {
    setTokenState(newToken);
    if (newToken) {
      localStorage.setItem('forever_token', newToken);
    } else {
      localStorage.removeItem('forever_token');
    }
  }, []);

  const setUser = useCallback((newUser) => {
    setUserState(newUser);
    if (newUser) {
      localStorage.setItem('forever_user', JSON.stringify(newUser));
    } else {
      localStorage.removeItem('forever_user');
    }
  }, []);

  const getProductsData = useCallback(async () => {
    try {
      setLoadingProducts(true);
      const response = await axios.get(`${backendUrl}/api/product/list`);
      if (response.data?.success) {
        setProducts(response.data.products || []);
      } else {
        toast.error(response.data?.message || 'Unable to load products');
      }
    } catch (error) {
      console.error('getProductsData error:', error);
      toast.error('Could not connect to catalog server.');
    } finally {
      setLoadingProducts(false);
    }
  }, [backendUrl]);

  const getUserCart = useCallback(
    async (activeToken) => {
      if (!activeToken) return;
      try {
        const response = await axios.post(
          `${backendUrl}/api/cart/get`,
          {},
          { headers: { token: activeToken } }
        );
        if (response.data?.success) {
          setCartItems(response.data.cartData || {});
        }
      } catch (error) {
        console.error('getUserCart error:', error);
      }
    },
    [backendUrl]
  );

  const getUserOrders = useCallback(
    async (activeToken = token) => {
      if (!activeToken) {
        setOrders([]);
        return [];
      }
      try {
        const response = await axios.post(
          `${backendUrl}/api/order/userorders`,
          {},
          { headers: { token: activeToken } }
        );
        if (response.data?.success) {
          const list = response.data.orders || [];
          setOrders(list);
          return list;
        }
      } catch (error) {
        console.error('getUserOrders error:', error);
      }
      return [];
    },
    [backendUrl, token]
  );

  useEffect(() => {
    getProductsData();
  }, [getProductsData]);

  useEffect(() => {
    if (token) {
      getUserCart(token);
      getUserOrders(token);
    }
  }, [token, getUserCart, getUserOrders]);

  useEffect(() => {
    if (!token) {
      localStorage.setItem('forever_guest_cart', JSON.stringify(cartItems));
    }
  }, [cartItems, token]);

  const addToCart = async (itemId, size) => {
    if (!size) {
      toast.error('Please select a garment size.');
      return false;
    }

    const updatedCart = structuredClone(cartItems);
    if (!updatedCart[itemId]) {
      updatedCart[itemId] = {};
    }
    updatedCart[itemId][size] = (updatedCart[itemId][size] || 0) + 1;
    setCartItems(updatedCart);

    if (token) {
      try {
        const response = await axios.post(
          `${backendUrl}/api/cart/add`,
          { itemId, size },
          { headers: { token } }
        );
        if (!response.data?.success) {
          toast.error(response.data?.message || 'Could not sync bag.');
        }
      } catch (error) {
        toast.error(error.response?.data?.message || 'Could not add item to bag.');
      }
    }

    toast.success('Added to your bag.');
    return true;
  };

  const updateQuantity = async (itemId, size, quantity) => {
    const qty = Math.max(0, Number(quantity) || 0);
    const updatedCart = structuredClone(cartItems);

    if (qty <= 0) {
      if (updatedCart[itemId]) {
        delete updatedCart[itemId][size];
        if (Object.keys(updatedCart[itemId]).length === 0) {
          delete updatedCart[itemId];
        }
      }
    } else {
      if (!updatedCart[itemId]) updatedCart[itemId] = {};
      updatedCart[itemId][size] = qty;
    }

    setCartItems(updatedCart);

    if (token) {
      try {
        await axios.post(
          `${backendUrl}/api/cart/update`,
          { itemId, size, quantity: qty },
          { headers: { token } }
        );
      } catch (error) {
        toast.error(error.response?.data?.message || 'Failed to update bag.');
      }
    }
  };

  const getCartCount = () => {
    let totalCount = 0;
    for (const itemId of Object.keys(cartItems)) {
      const sizesObj = cartItems[itemId] || {};
      for (const size of Object.keys(sizesObj)) {
        const qty = Number(sizesObj[size]) || 0;
        if (qty > 0) totalCount += qty;
      }
    }
    return totalCount;
  };

  const getCartAmount = () => {
    let totalAmount = 0;
    for (const itemId of Object.keys(cartItems)) {
      const product = products.find((p) => p._id === itemId);
      if (!product) continue;
      const sizesObj = cartItems[itemId] || {};
      for (const size of Object.keys(sizesObj)) {
        const qty = Number(sizesObj[size]) || 0;
        if (qty > 0) {
          totalAmount += product.price * qty;
        }
      }
    }
    return totalAmount;
  };

  const logout = () => {
    setToken('');
    setUser(null);
    setCartItems({});
    setOrders([]);
    localStorage.removeItem('forever_guest_cart');
    toast.info('Signed out of FOREVER.');
    navigate('/login');
  };

  const value = {
    products,
    loadingProducts,
    getProductsData,
    currency,
    delivery_fee,
    search,
    setSearch,
    showSearch,
    setShowSearch,
    cartItems,
    setCartItems,
    addToCart,
    updateQuantity,
    getCartCount,
    getCartAmount,
    navigate,
    backendUrl,
    adminUrl,
    token,
    setToken,
    user,
    setUser,
    orders,
    setOrders,
    getUserOrders,
    logout,
  };

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
};

export default ShopContextProvider;
