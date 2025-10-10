import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    price: { type: Number, required: true },
    description: { type: String, required: true },
    images: { type: [String], required: true },
    rating: { type: Number, default: 0 },
    quantity: { type: Number, default: 0 },
    discount: { type: Number, default: 0 },
    category: { type: String, required: true },
    isFlashSale: { type: Boolean, default: false },
    flashSaleEndTime: { type: Date },
    isSpecialOffer: { type: Boolean, default: false },
    specialOfferLimit: { type: Number, default: 0 },
    isFeatured: { type: Boolean, default: false },
  },
  { timestamps: true }
);


const Product = mongoose.model("Product", productSchema);

export default Product;
