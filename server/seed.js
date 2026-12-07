import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import path from 'path';
import { fileURLToPath } from 'url';
import connectDB from './config/mongodb.js';
import Product from './models/productModel.js';
import User from './models/userModel.js';
import Order from './models/orderModel.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, '.env') });

const DESCRIPTIONS = {
  Topwear:
    'A lightweight, breathable silhouette crafted from fine combed organic cotton with clean French seams and an effortless drape for everyday layering.',
  Bottomwear:
    'Tailored for a refined, elongated line with structured waist construction, crisp pleats, and fluid movement from studio to evening.',
  Winterwear:
    'Engineered for warmth without bulk, finished with brushed natural fibers, storm-welted pockets, and architectural outerwear proportions.',
};

const rawCatalog = [
  { name: 'Women Round Neck Cotton Top', price: 100, image: ['/uploads/p_img1.png'], category: 'Women', subCategory: 'Topwear', sizes: ['S', 'M', 'L', 'XL'], bestseller: true },
  { name: 'Men Round Neck Pure Cotton T-shirt', price: 200, image: ['/uploads/p_img2_1.png', '/uploads/p_img2_2.png', '/uploads/p_img2_3.png', '/uploads/p_img2_4.png'], category: 'Men', subCategory: 'Topwear', sizes: ['S', 'M', 'L', 'XL'], bestseller: true },
  { name: 'Girls Round Neck Cotton Top', price: 220, image: ['/uploads/p_img3.png'], category: 'Kids', subCategory: 'Topwear', sizes: ['S', 'M', 'L', 'XL'], bestseller: true },
  { name: 'Men Classic Ribbed Crewneck Tee', price: 110, image: ['/uploads/p_img4.png'], category: 'Men', subCategory: 'Topwear', sizes: ['S', 'M', 'L', 'XL'], bestseller: true },
  { name: 'Women Editorial Cotton Knit Top', price: 130, image: ['/uploads/p_img5.png'], category: 'Women', subCategory: 'Topwear', sizes: ['S', 'M', 'L', 'XL'], bestseller: true },
  { name: 'Girls Soft Jersey Everyday Top', price: 140, image: ['/uploads/p_img6.png'], category: 'Kids', subCategory: 'Topwear', sizes: ['S', 'M', 'L', 'XL'], bestseller: true },
  { name: 'Men Tapered Fit Flat-Front Trousers', price: 190, image: ['/uploads/p_img7.png'], category: 'Men', subCategory: 'Bottomwear', sizes: ['S', 'M', 'L', 'XL'], bestseller: false },
  { name: 'Men Relaxed Studio Cotton Tee', price: 140, image: ['/uploads/p_img8.png'], category: 'Men', subCategory: 'Topwear', sizes: ['S', 'M', 'L', 'XL'], bestseller: false },
  { name: 'Girls Pleated Sleeve Cotton Top', price: 100, image: ['/uploads/p_img9.png'], category: 'Kids', subCategory: 'Topwear', sizes: ['S', 'M', 'L', 'XL'], bestseller: false },
  { name: 'Men Pleated Tailored Wool Trousers', price: 110, image: ['/uploads/p_img10.png'], category: 'Men', subCategory: 'Bottomwear', sizes: ['S', 'M', 'L', 'XL'], bestseller: false },
  { name: 'Men Minimalist Organic Cotton Tee', price: 120, image: ['/uploads/p_img11.png'], category: 'Men', subCategory: 'Topwear', sizes: ['S', 'M', 'L', 'XL'], bestseller: false },
  { name: 'Men Heavyweight Jersey Pullover Tee', price: 150, image: ['/uploads/p_img12.png'], category: 'Men', subCategory: 'Topwear', sizes: ['S', 'M', 'L', 'XL'], bestseller: false },
  { name: 'Women Draped Poplin Collar Top', price: 130, image: ['/uploads/p_img13.png'], category: 'Women', subCategory: 'Topwear', sizes: ['S', 'M', 'L', 'XL'], bestseller: false },
  { name: 'Boy Round Neck Pure Cotton T-shirt', price: 160, image: ['/uploads/p_img14.png'], category: 'Kids', subCategory: 'Topwear', sizes: ['S', 'M', 'L', 'XL'], bestseller: false },
  { name: 'Men Straight-Leg Chino Trousers', price: 140, image: ['/uploads/p_img15.png'], category: 'Men', subCategory: 'Bottomwear', sizes: ['S', 'M', 'L', 'XL'], bestseller: false },
  { name: 'Girls Embroidered Trim Cotton Top', price: 170, image: ['/uploads/p_img16.png'], category: 'Kids', subCategory: 'Topwear', sizes: ['S', 'M', 'L', 'XL'], bestseller: false },
  { name: 'Men Relaxed Fit Utility Trousers', price: 150, image: ['/uploads/p_img17.png'], category: 'Men', subCategory: 'Bottomwear', sizes: ['S', 'M', 'L', 'XL'], bestseller: false },
  { name: 'Boy Essential Striped Cotton Tee', price: 180, image: ['/uploads/p_img18.png'], category: 'Kids', subCategory: 'Topwear', sizes: ['S', 'M', 'L', 'XL'], bestseller: false },
  { name: 'Boy Soft Knit Everyday T-shirt', price: 160, image: ['/uploads/p_img19.png'], category: 'Kids', subCategory: 'Topwear', sizes: ['S', 'M', 'L', 'XL'], bestseller: false },
  { name: 'Women Palazzo Pants with Waist Belt', price: 190, image: ['/uploads/p_img20.png'], category: 'Women', subCategory: 'Bottomwear', sizes: ['S', 'M', 'L', 'XL'], bestseller: false },
  { name: 'Women Zip-Front Relaxed Fit Jacket', price: 170, image: ['/uploads/p_img21.png'], category: 'Women', subCategory: 'Winterwear', sizes: ['S', 'M', 'L', 'XL'], bestseller: false },
  { name: 'Women High-Rise Belted Wide Trousers', price: 200, image: ['/uploads/p_img22.png'], category: 'Women', subCategory: 'Bottomwear', sizes: ['S', 'M', 'L', 'XL'], bestseller: false },
  { name: 'Boy Atelier Cotton Pocket Tee', price: 180, image: ['/uploads/p_img23.png'], category: 'Kids', subCategory: 'Topwear', sizes: ['S', 'M', 'L', 'XL'], bestseller: false },
  { name: 'Boy Raglan Sleeve Cotton T-shirt', price: 210, image: ['/uploads/p_img24.png'], category: 'Kids', subCategory: 'Topwear', sizes: ['S', 'M', 'L', 'XL'], bestseller: false },
  { name: 'Girls Tiered Hem Cotton Blouse', price: 190, image: ['/uploads/p_img25.png'], category: 'Kids', subCategory: 'Topwear', sizes: ['S', 'M', 'L', 'XL'], bestseller: false },
  { name: 'Women Belted Wool-Blend Overcoat', price: 220, image: ['/uploads/p_img26.png'], category: 'Women', subCategory: 'Winterwear', sizes: ['S', 'M', 'L', 'XL'], bestseller: false },
  { name: 'Girls Floral Print Studio Top', price: 200, image: ['/uploads/p_img27.png'], category: 'Kids', subCategory: 'Topwear', sizes: ['S', 'M', 'L', 'XL'], bestseller: false },
  { name: 'Men Slim Fit Relaxed Denim Jacket', price: 230, image: ['/uploads/p_img28.png'], category: 'Men', subCategory: 'Winterwear', sizes: ['S', 'M', 'L', 'XL'], bestseller: false },
  { name: 'Women Structured Jersey Mock-Neck Top', price: 210, image: ['/uploads/p_img29.png'], category: 'Women', subCategory: 'Topwear', sizes: ['S', 'M', 'L', 'XL'], bestseller: false },
  { name: 'Girls Organic Cotton Ruffle Top', price: 240, image: ['/uploads/p_img30.png'], category: 'Kids', subCategory: 'Topwear', sizes: ['S', 'M', 'L', 'XL'], bestseller: false },
  { name: 'Men Mercerized Cotton Studio Tee', price: 220, image: ['/uploads/p_img31.png'], category: 'Men', subCategory: 'Topwear', sizes: ['S', 'M', 'L', 'XL'], bestseller: false },
  { name: 'Men Tailored Henley Knit Top', price: 250, image: ['/uploads/p_img32.png'], category: 'Men', subCategory: 'Topwear', sizes: ['S', 'M', 'L', 'XL'], bestseller: false },
  { name: 'Girls Knit Ribbed Collar Top', price: 230, image: ['/uploads/p_img33.png'], category: 'Kids', subCategory: 'Topwear', sizes: ['S', 'M', 'L', 'XL'], bestseller: false },
  { name: 'Women Mulberry Silk-Cotton Top', price: 260, image: ['/uploads/p_img34.png'], category: 'Women', subCategory: 'Topwear', sizes: ['S', 'M', 'L', 'XL'], bestseller: false },
  { name: 'Women Quilted Atelier Crop Jacket', price: 240, image: ['/uploads/p_img35.png'], category: 'Women', subCategory: 'Winterwear', sizes: ['S', 'M', 'L', 'XL'], bestseller: false },
  { name: 'Women Cashmere-Blend Trench Jacket', price: 270, image: ['/uploads/p_img36.png'], category: 'Women', subCategory: 'Winterwear', sizes: ['S', 'M', 'L', 'XL'], bestseller: false },
  { name: 'Women Minimalist Sleeved Linen Top', price: 250, image: ['/uploads/p_img37.png'], category: 'Women', subCategory: 'Topwear', sizes: ['S', 'M', 'L', 'XL'], bestseller: false },
  { name: 'Men Brushed Jersey Longline Tee', price: 280, image: ['/uploads/p_img38.png'], category: 'Men', subCategory: 'Topwear', sizes: ['S', 'M', 'L', 'XL'], bestseller: false },
  { name: 'Men Printed Plain Cotton Shirt', price: 260, image: ['/uploads/p_img39.png'], category: 'Men', subCategory: 'Topwear', sizes: ['S', 'M', 'L', 'XL'], bestseller: false },
  { name: 'Men Indigo Selvedge Field Jacket', price: 290, image: ['/uploads/p_img40.png'], category: 'Men', subCategory: 'Winterwear', sizes: ['S', 'M', 'L', 'XL'], bestseller: false },
  { name: 'Men Combed Pima Cotton T-shirt', price: 270, image: ['/uploads/p_img41.png'], category: 'Men', subCategory: 'Topwear', sizes: ['S', 'M', 'L', 'XL'], bestseller: false },
  { name: 'Boy Classic Atelier Knit T-shirt', price: 300, image: ['/uploads/p_img42.png'], category: 'Kids', subCategory: 'Topwear', sizes: ['S', 'M', 'L', 'XL'], bestseller: false },
  { name: 'Kid Tapered Slim Fit Trouser', price: 280, image: ['/uploads/p_img43.png'], category: 'Kids', subCategory: 'Bottomwear', sizes: ['S', 'M', 'L', 'XL'], bestseller: false },
  { name: 'Women Double-Breasted Studio Jacket', price: 310, image: ['/uploads/p_img44.png'], category: 'Women', subCategory: 'Winterwear', sizes: ['S', 'M', 'L', 'XL'], bestseller: false },
  { name: 'Men Brushed Twill Bomber Jacket', price: 290, image: ['/uploads/p_img45.png'], category: 'Men', subCategory: 'Winterwear', sizes: ['S', 'M', 'L', 'XL'], bestseller: false },
  { name: 'Men Raw Denim Shearling Jacket', price: 320, image: ['/uploads/p_img46.png'], category: 'Men', subCategory: 'Winterwear', sizes: ['S', 'M', 'L', 'XL'], bestseller: false },
  { name: 'Kid Relaxed Cargo Chino Trouser', price: 300, image: ['/uploads/p_img47.png'], category: 'Kids', subCategory: 'Bottomwear', sizes: ['S', 'M', 'L', 'XL'], bestseller: false },
  { name: 'Men Tailored Wool Atelier Jacket', price: 330, image: ['/uploads/p_img48.png'], category: 'Men', subCategory: 'Winterwear', sizes: ['S', 'M', 'L', 'XL'], bestseller: false },
  { name: 'Kid Pleated Twill Tapered Trouser', price: 310, image: ['/uploads/p_img49.png'], category: 'Kids', subCategory: 'Bottomwear', sizes: ['S', 'M', 'L', 'XL'], bestseller: false },
  { name: 'Kid Brushed Cotton Chino Trouser', price: 340, image: ['/uploads/p_img50.png'], category: 'Kids', subCategory: 'Bottomwear', sizes: ['S', 'M', 'L', 'XL'], bestseller: false },
  { name: 'Women Tailored Cropped Wool Jacket', price: 320, image: ['/uploads/p_img51.png'], category: 'Women', subCategory: 'Winterwear', sizes: ['S', 'M', 'L', 'XL'], bestseller: false },
  { name: 'Men Heavyweight Structured Denim Jacket', price: 350, image: ['/uploads/p_img52.png'], category: 'Men', subCategory: 'Winterwear', sizes: ['S', 'M', 'L', 'XL'], bestseller: false },
];

const seed = async () => {
  try {
    await connectDB();

    const baseDate = Date.now() - rawCatalog.length * 60000;
    const productsToInsert = rawCatalog.map((item, idx) => ({
      ...item,
      description: DESCRIPTIONS[item.subCategory] || DESCRIPTIONS.Topwear,
      // Give bestsellers and curated variety newer timestamps so Latest Collection shows a rich mix
      date: baseDate + (rawCatalog.length - idx) * 60000,
    }));

    await Product.deleteMany({});
    const insertedProducts = await Product.insertMany(productsToInsert);
    console.log(`Seeded ${insertedProducts.length} products into MongoDB.`);

    // Ensure demo customer exists
    const demoEmail = 'claire@foreveratelier.com';
    let demoUser = await User.findOne({ email: demoEmail });
    if (!demoUser) {
      const hashedPassword = await bcrypt.hash('password123', 10);
      demoUser = await User.create({
        name: 'Claire Beaumont',
        email: demoEmail,
        password: hashedPassword,
        cartData: {},
      });
      console.log('Created demo customer account: claire@foreveratelier.com / password123');
    }

    // Ensure sample orders exist for demo & admin visibility
    const existingOrders = await Order.countDocuments();
    if (existingOrders === 0 && insertedProducts.length >= 2) {
      await Order.insertMany([
        {
          userId: String(demoUser._id),
          items: [
            {
              _id: String(insertedProducts[0]._id),
              name: insertedProducts[0].name,
              price: insertedProducts[0].price,
              image: insertedProducts[0].image,
              size: 'M',
              quantity: 1,
            },
            {
              _id: String(insertedProducts[4]._id),
              name: insertedProducts[4].name,
              price: insertedProducts[4].price,
              image: insertedProducts[4].image,
              size: 'S',
              quantity: 1,
            },
          ],
          amount: insertedProducts[0].price + insertedProducts[4].price + 10,
          address: {
            firstName: 'Claire',
            lastName: 'Beaumont',
            email: demoEmail,
            street: '547 Mercer Street, Suite 402',
            city: 'New York',
            state: 'NY',
            zipcode: '10013',
            country: 'USA',
            phone: '+1 212 555 0194',
          },
          status: 'Out for Delivery',
          paymentMethod: 'Stripe',
          payment: true,
          date: Date.now() - 2 * 24 * 60 * 60 * 1000,
        },
        {
          userId: String(demoUser._id),
          items: [
            {
              _id: String(insertedProducts[1]._id),
              name: insertedProducts[1].name,
              price: insertedProducts[1].price,
              image: insertedProducts[1].image,
              size: 'L',
              quantity: 1,
            },
          ],
          amount: insertedProducts[1].price + 10,
          address: {
            firstName: 'Claire',
            lastName: 'Beaumont',
            email: demoEmail,
            street: '547 Mercer Street, Suite 402',
            city: 'New York',
            state: 'NY',
            zipcode: '10013',
            country: 'USA',
            phone: '+1 212 555 0194',
          },
          status: 'Delivered',
          paymentMethod: 'COD',
          payment: false,
          date: Date.now() - 7 * 24 * 60 * 60 * 1000,
        },
      ]);
      console.log('Seeded 2 sample orders for demo customer.');
    }

    await mongoose.connection.close();
    console.log('Seed completed cleanly.');
    process.exit(0);
  } catch (error) {
    console.error('Seed failed:', error);
    process.exit(1);
  }
};

seed();
