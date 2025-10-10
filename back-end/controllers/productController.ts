import { Request, Response } from "express";
import Product from "../models/productModel";

// ========== ADMIN FUNCTIONS ==========

// Create a new product (Admin only)
export const createProduct = async (req: Request, res: Response) => {
  try {
    const {
      name,
      price,
      description,
      images,
      rating,
      quantity,
      discount,
      category,
      isFlashSale,
      flashSaleEndTime,
      isSpecialOffer,
      specialOfferLimit,
      isFeatured,
    } = req.body;

    if (!name || !price || !description || !images || images.length < 1 || !category) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const product = await Product.create({
      name,
      price,
      description,
      images,
      rating: rating || 0,
      quantity: quantity || 0,
      discount: discount || 0,
      category,
      isFlashSale: isFlashSale || false,
      flashSaleEndTime,
      isSpecialOffer: isSpecialOffer || false,
      specialOfferLimit,
      isFeatured: isFeatured || false,
    });

    res.status(201).json({ message: "Product created successfully", product });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// Update product (Admin)
export const updateProduct = async (req: Request, res: Response) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    
    res.status(200).json({ message: "Product updated", product });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// Delete product (Admin)
export const deleteProduct = async (req: Request, res: Response) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    
    res.status(200).json({ message: "Product deleted" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// ========== PUBLIC HOMEPAGE FUNCTIONS ==========

// Get all products (with pagination, filters, sorting)
export const getAllProducts = async (req: Request, res: Response) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 12;
    const skip = (page - 1) * limit;

    const query: any = {};
    
    // Optional filters
    if (req.query.category) {
      query.category = req.query.category;
    }
    
    if (req.query.minPrice || req.query.maxPrice) {
      query.price = {};
      if (req.query.minPrice) query.price.$gte = parseFloat(req.query.minPrice as string);
      if (req.query.maxPrice) query.price.$lte = parseFloat(req.query.maxPrice as string);
    }

    const products = await Product.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Product.countDocuments(query);

    res.status(200).json({
      products,
      pagination: {
        currentPage: page,
        totalPages: Math.ceil(total / limit),
        totalProducts: total,
        limit,
      },
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// Get single product by ID (for product detail page)
export const getProductById = async (req: Request, res: Response) => {
  try {
    const product = await Product.findById(req.params.id);
    
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    
    res.status(200).json(product);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// Get Flash Sales (Limited time offers with countdown)
export const getFlashSales = async (req: Request, res: Response) => {
  try {
    const now = new Date();
    
    // Only get flash sales that haven't expired yet
    const flashSales = await Product.find({
      isFlashSale: true,
      flashSaleEndTime: { $gt: now },
      quantity: { $gt: 0 }, // Only show if in stock
    })
      .sort({ flashSaleEndTime: 1 }) // Show ending soon first
      .limit(10);

    res.status(200).json(flashSales);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// Get Best Selling Products
export const getBestSelling = async (req: Request, res: Response) => {
  try {
    const limit = parseInt(req.query.limit as string) || 8;
    
    const bestSelling = await Product.find({ quantity: { $gt: 0 } })
      .sort({ salesCount: -1 }) // Sort by highest sales
      .limit(limit);

    res.status(200).json(bestSelling);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// Get Special Offers (Limited quantity deals)
export const getSpecialOffers = async (req: Request, res: Response) => {
  try {
    const specialOffers = await Product.find({
      isSpecialOffer: true,
      quantity: { $gt: 0 },
      $expr: {
        $lte: ["$salesCount", "$specialOfferLimit"], // Still within limit
      },
    })
      .sort({ discount: -1 }) // Show highest discount first
      .limit(8);

    res.status(200).json(specialOffers);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// Get New Arrivals
export const getNewArrivals = async (req: Request, res: Response) => {
  try {
    const limit = parseInt(req.query.limit as string) || 8;
    
    // Get products from last 30 days
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const newArrivals = await Product.find({
      createdAt: { $gte: thirtyDaysAgo },
      quantity: { $gt: 0 },
    })
      .sort({ createdAt: -1 })
      .limit(limit);

    res.status(200).json(newArrivals);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// Get Featured/Explore Products
export const getFeaturedProducts = async (req: Request, res: Response) => {
  try {
    const limit = parseInt(req.query.limit as string) || 12;
    
    const featured = await Product.find({
      isFeatured: true,
      quantity: { $gt: 0 },
    })
      .sort({ rating: -1, salesCount: -1 })
      .limit(limit);

    res.status(200).json(featured);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// Get products by category
export const getProductsByCategory = async (req: Request, res: Response) => {
  try {
    const { categoryName } = req.params;
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 12;
    const skip = (page - 1) * limit;

    const products = await Product.find({ 
      category: categoryName,
      quantity: { $gt: 0 }
    })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Product.countDocuments({ category: categoryName });

    res.status(200).json({
      category: categoryName,
      products,
      pagination: {
        currentPage: page,
        totalPages: Math.ceil(total / limit),
        totalProducts: total,
        limit,
      },
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// Get all categories (for Browse by Category section)
export const getAllCategories = async (req: Request, res: Response) => {
  try {
    // Get unique categories with product count
    const categories = await Product.aggregate([
      {
        $group: {
          _id: "$category",
          count: { $sum: 1 },
          thumbnail: { $first: "$images" }, // Get first product image as thumbnail
        },
      },
      {
        $project: {
          _id: 0,
          name: "$_id",
          count: 1,
          thumbnail: { $arrayElemAt: ["$thumbnail", 0] }, // Get first image from array
        },
      },
      {
        $sort: { count: -1 },
      },
    ]);

    res.status(200).json(categories);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};