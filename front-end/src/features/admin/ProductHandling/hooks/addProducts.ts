import { useState } from "react";
import api from "../../../../api/axios";
import { type Product } from "../../../../types/product";

export const useAddProduct = () => {
const [formData, setFormData] = useState<Product>({
  _id: "",
  name: "",
  price: 0,
  description: "",
  images: [],
  category: "",
  quantity: 0,
  discount: 0,
  rating: 0,
  isFlashSale: false,
  flashSaleEndTime: "",
  isSpecialOffer: false,
  specialOfferLimit: 0,
  isFeatured: false,
});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;

    if (type === "checkbox") {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData((prev) => ({ ...prev, [name]: checked }));
    } else if (type === "number") {
      setFormData((prev) => ({ ...prev, [name]: parseFloat(value) || 0 }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const setImages = (images: string[]) => {
    setFormData((prev) => ({ ...prev, images }));
  };

  const validateForm = () => {
    if (!formData.name.trim()) return "Product name is required";
    if (formData.price <= 0) return "Price must be greater than 0";
    if (!formData.description.trim()) return "Description is required";
    if (formData.images.length === 0) return "At least one image is required";
    if (!formData.category) return "Category is required";
    return "";
  };

  const submitProduct = async (): Promise<{ success: boolean }> => {
  const validationError = validateForm();
  if (validationError) {
    setError(validationError);
    return { success: false };
  }

  setLoading(true);
  setError("");

  try {
    const payload = {
      ...formData,
      flashSaleEndTime: formData.isFlashSale
        ? new Date(formData.flashSaleEndTime as any)
        : undefined,
    };

    const response = await api.post("/products", payload);

    if (response.status === 201) return { success: true };

    setError("Failed to create product");
    return { success: false };
  } catch (err: any) {
    setError(err.response?.data?.message || "Failed to create product");
    return { success: false };
  } finally {
    setLoading(false);
  }
};

  return {
    formData,
    loading,
    error,
    setFormData,
    handleInputChange,
    setImages,
    submitProduct,
  };
};
