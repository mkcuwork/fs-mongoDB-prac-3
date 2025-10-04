const Product = require('../models/Product');

// Insert sample products
const insertSampleProducts = async (req, res) => {
  try {
    const products = [
      {
        name: 'T-shirt',
        price: 20,
        category: 'Clothing',
        variants: [
          { color: 'Red', size: 'M', stock: 50 },
          { color: 'Blue', size: 'L', stock: 30 }
        ]
      },
      {
        name: 'Sneakers',
        price: 60,
        category: 'Footwear',
        variants: [
          { color: 'White', size: '42', stock: 20 },
          { color: 'Black', size: '40', stock: 15 }
        ]
      },
      {
        name: 'Jeans',
        price: 40,
        category: 'Clothing',
        variants: [
          { color: 'Blue', size: '32', stock: 25 },
          { color: 'Black', size: '34', stock: 10 }
        ]
      }
    ];

    const inserted = await Product.insertMany(products);
    res.status(201).json(inserted);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all products
const getAllProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get products by category
const getProductsByCategory = async (req, res) => {
  try {
    const category = req.params.category;
    const products = await Product.find({ category });
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Project only variant details
const getProductVariants = async (req, res) => {
  try {
    const products = await Product.find({}, { name: 1, variants: 1, _id: 0 });
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  insertSampleProducts,
  getAllProducts,
  getProductsByCategory,
  getProductVariants
};
