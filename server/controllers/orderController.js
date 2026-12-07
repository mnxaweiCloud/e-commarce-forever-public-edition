import Order from '../models/orderModel.js';
import User from '../models/userModel.js';

const ALLOWED_STATUSES = ['Order Placed', 'Out for Delivery', 'Delivered'];

const createOrderWithMethod = async (req, res, paymentMethod, paymentCompleted) => {
  try {
    const userId = req.userId;
    const { items, amount, address } = req.body;

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ success: false, message: 'Your bag is empty.' });
    }
    if (!address || typeof address !== 'object') {
      return res.status(400).json({ success: false, message: 'Delivery address is required.' });
    }

    const order = await Order.create({
      userId,
      items,
      amount: Number(amount),
      address,
      status: 'Order Placed',
      paymentMethod,
      payment: paymentCompleted,
      date: Date.now(),
    });

    await User.findByIdAndUpdate(userId, { cartData: {} });

    return res.status(201).json({
      success: true,
      message: `Order placed via ${paymentMethod}.`,
      order,
    });
  } catch (error) {
    console.error(`createOrderWithMethod (${paymentMethod}) error:`, error);
    return res.status(500).json({ success: false, message: error.message });
  }
};

const placeOrder = (req, res) => createOrderWithMethod(req, res, 'COD', false);
const placeOrderStripe = (req, res) => createOrderWithMethod(req, res, 'Stripe', true);
const placeOrderRazorpay = (req, res) => createOrderWithMethod(req, res, 'Razorpay', true);

const userOrders = async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.userId }).sort({ date: -1 });
    return res.json({ success: true, orders });
  } catch (error) {
    console.error('userOrders error:', error);
    return res.status(500).json({ success: false, message: error.message });
  }
};

const allOrders = async (req, res) => {
  try {
    const orders = await Order.find({}).sort({ date: -1 });
    return res.json({ success: true, orders });
  } catch (error) {
    console.error('allOrders error:', error);
    return res.status(500).json({ success: false, message: error.message });
  }
};

const updateStatus = async (req, res) => {
  try {
    const { orderId, status } = req.body;
    if (!orderId || !ALLOWED_STATUSES.includes(status)) {
      return res.status(400).json({
        success: false,
        message: `Invalid status. Allowed values: ${ALLOWED_STATUSES.join(', ')}`,
      });
    }

    const order = await Order.findByIdAndUpdate(orderId, { status }, { new: true });
    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found.' });
    }

    return res.json({ success: true, message: 'Order status updated.', order });
  } catch (error) {
    console.error('updateStatus error:', error);
    return res.status(500).json({ success: false, message: error.message });
  }
};

export {
  placeOrder,
  placeOrderStripe,
  placeOrderRazorpay,
  userOrders,
  allOrders,
  updateStatus,
};
