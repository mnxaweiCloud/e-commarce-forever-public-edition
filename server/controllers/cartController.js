import User from '../models/userModel.js';

const addToCart = async (req, res) => {
  try {
    const userId = req.userId;
    const { itemId, size } = req.body;

    if (!itemId || !size) {
      return res.status(400).json({ success: false, message: 'Product ID and size are required.' });
    }

    const userData = await User.findById(userId);
    if (!userData) {
      return res.status(404).json({ success: false, message: 'User not found.' });
    }

    const cartData = { ...(userData.cartData || {}) };
    if (!cartData[itemId]) {
      cartData[itemId] = {};
    }
    cartData[itemId][size] = (cartData[itemId][size] || 0) + 1;

    await User.findByIdAndUpdate(userId, { cartData });
    return res.json({ success: true, message: 'Added to bag.', cartData });
  } catch (error) {
    console.error('addToCart error:', error);
    return res.status(500).json({ success: false, message: error.message });
  }
};

const updateCart = async (req, res) => {
  try {
    const userId = req.userId;
    const { itemId, size, quantity } = req.body;

    if (!itemId || !size || quantity === undefined) {
      return res.status(400).json({ success: false, message: 'Product ID, size, and quantity are required.' });
    }

    const userData = await User.findById(userId);
    if (!userData) {
      return res.status(404).json({ success: false, message: 'User not found.' });
    }

    const cartData = { ...(userData.cartData || {}) };
    const qty = Number(quantity);

    if (qty <= 0) {
      if (cartData[itemId]) {
        delete cartData[itemId][size];
        if (Object.keys(cartData[itemId]).length === 0) {
          delete cartData[itemId];
        }
      }
    } else {
      if (!cartData[itemId]) {
        cartData[itemId] = {};
      }
      cartData[itemId][size] = qty;
    }

    await User.findByIdAndUpdate(userId, { cartData });
    return res.json({ success: true, message: 'Cart updated.', cartData });
  } catch (error) {
    console.error('updateCart error:', error);
    return res.status(500).json({ success: false, message: error.message });
  }
};

const getUserCart = async (req, res) => {
  try {
    const userId = req.userId;
    const userData = await User.findById(userId);
    if (!userData) {
      return res.status(404).json({ success: false, message: 'User not found.' });
    }

    return res.json({ success: true, cartData: userData.cartData || {} });
  } catch (error) {
    console.error('getUserCart error:', error);
    return res.status(500).json({ success: false, message: error.message });
  }
};

export { addToCart, updateCart, getUserCart };
