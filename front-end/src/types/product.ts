export interface Product {
  _id: string;
  name: string;
  price: number;
  description: string;
  images: string[];
  category: string;
  quantity: number;
  discount: number;
  rating: number;
  isFlashSale: boolean;
  flashSaleEndTime?: string; // ✅ store as string for input
  isSpecialOffer: boolean;
  specialOfferLimit: number;
  isFeatured: boolean;
}


export interface Category {
  name: string;
  count: number;
  thumbnail: string;
}