import Product from '../models/productModel.js';

const addProduct = async (req, res) => {
  try {
    const { name, description, price, category, subCategory, sizes, bestseller } = req.body;

    if (!name || !description || price === undefined || !category || !subCategory) {
      return res.status(400).json({ success: false, message: 'All product fields are required.' });
    }

    const uploadedFiles = [];
    if (req.files) {
      if (Array.isArray(req.files)) {
        uploadedFiles.push(...req.files);
      } else {
        ['image1', 'image2', 'image3', 'image4'].forEach((key) => {
          if (req.files[key] && req.files[key][0]) {
            uploadedFiles.push(req.files[key][0]);
          }
        });
      }
    }

    const imagesUrl = uploadedFiles.slice(0, 4).map((file) => `/uploads/${file.filename}`);

    if (imagesUrl.length === 0) {
      return res.status(400).json({ success: false, message: 'Please upload at least one product image.' });
    }

    let parsedSizes = ['S', 'M', 'L', 'XL'];
    if (sizes) {
      if (Array.isArray(sizes)) {
        parsedSizes = sizes;
      } else {
        try {
          parsedSizes = JSON.parse(sizes);
        } catch {
          parsedSizes = String(sizes)
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean);
        }
      }
    }

    if (!parsedSizes.length) {
      return res.status(400).json({ success: false, message: 'Select at least one size.' });
    }

    const product = await Product.create({
      name: name.trim(),
      description: description.trim(),
      price: Number(price),
      category,
      subCategory,
      bestseller: bestseller === 'true' || bestseller === true,
      sizes: parsedSizes,
      image: imagesUrl,
      date: Date.now(),
    });

    return res.status(201).json({ success: true, message: 'Product added to catalog.', product });
  } catch (error) {
    console.error('addProduct error:', error);
    return res.status(500).json({ success: false, message: error.message });
  }
};

const listProducts = async (req, res) => {
  try {
    const products = await Product.find({}).sort({ date: -1 });
    return res.json({ success: true, products });
  } catch (error) {
    console.error('listProducts error:', error);
    return res.status(500).json({ success: false, message: error.message });
  }
};

const removeProduct = async (req, res) => {
  try {
    const id = req.body.id || req.body._id;
    if (!id) {
      return res.status(400).json({ success: false, message: 'Product ID is required.' });
    }

    const deleted = await Product.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: 'Product not found.' });
    }

    return res.json({ success: true, message: 'Product removed.' });
  } catch (error) {
    console.error('removeProduct error:', error);
    return res.status(500).json({ success: false, message: error.message });
  }
};

const singleProduct = async (req, res) => {
  try {
    const productId = req.body.productId || req.body.id;
    if (!productId) {
      return res.status(400).json({ success: false, message: 'Product ID is required.' });
    }

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found.' });
    }

    return res.json({ success: true, product });
  } catch (error) {
    console.error('singleProduct error:', error);
    return res.status(500).json({ success: false, message: error.message });
  }
};

export { addProduct, listProducts, removeProduct, singleProduct };
