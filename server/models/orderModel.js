import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  items: { type: Array, required: true },
  amount: { type: Number, required: true, min: 0 },
  address: { type: Object, required: true },
  status: {
    type: String,
    required: true,
    enum: ['Order Placed', 'Out for Delivery', 'Delivered'],
    default: 'Order Placed',
  },
  paymentMethod: {
    type: String,
    required: true,
    enum: ['COD', 'Stripe', 'Razorpay'],
  },
  payment: { type: Boolean, required: true, default: false },
  date: { type: Number, required: true, default: Date.now },
});

const Order = mongoose.models.Order || mongoose.model('Order', orderSchema);

export default Order;
