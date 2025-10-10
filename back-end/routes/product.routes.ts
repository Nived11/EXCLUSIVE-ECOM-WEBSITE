import express from "express";
import {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
  getFlashSales,
  getBestSelling,
  getSpecialOffers,
  getNewArrivals,
  getFeaturedProducts,
  getProductsByCategory,
  getAllCategories
} from "../controllers/productController";

const router = express.Router();

// ========== PUBLIC ROUTES FOR HOMEPAGE ==========

// Get all products (general listing with pagination)
router.get("/", getAllProducts);

// Flash Sales - Limited time offers with countdown
router.get("/flash-sales", getFlashSales);

// Best Selling Products
router.get("/best-selling", getBestSelling);

// Special Offers - Limited quantity deals
router.get("/special-offers", getSpecialOffers);

// New Arrivals - Recently added products
router.get("/new-arrivals", getNewArrivals);

// Featured/Explore Products
router.get("/featured", getFeaturedProducts);

// Get products by specific category
router.get("/category/:categoryName", getProductsByCategory);

// Get all categories (for Browse by Category section)
router.get("/categories/all", getAllCategories);

// Get single product by ID (for product detail page)
router.get("/:id", getProductById);

// ========== ADMIN ROUTES ==========
// (Add auth middleware later)

// Create new product
router.post("/", createProduct);

// Update product
router.put("/:id", updateProduct);

// Delete product
router.delete("/:id", deleteProduct);

export default router;