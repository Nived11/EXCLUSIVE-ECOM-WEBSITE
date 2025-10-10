import { useState } from "react";
import { X, Upload, Image as ImageIcon } from "lucide-react";

interface ImageUploadProps {
  images: string[];
  setImages: (images: string[]) => void;
  maxImages?: number;
}

const ImageUpload = ({ images, setImages, maxImages = 5 }: ImageUploadProps) => {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  // Convert file to base64 string
  const convertToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = (error) => reject(error);
    });
  };

  // Handle file selection
  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setError("");
    setUploading(true);

    try {
      const newImages: string[] = [];

      // Check if adding these files would exceed max limit
      if (images.length + files.length > maxImages) {
        setError(`You can only upload up to ${maxImages} images`);
        setUploading(false);
        return;
      }

      // Convert each file to base64
      for (let i = 0; i < files.length; i++) {
        const file = files[i];

        // Validate file type
        if (!file.type.startsWith("image/")) {
          setError(`${file.name} is not a valid image file`);
          continue;
        }

        // Validate file size (max 5MB)
        if (file.size > 5 * 1024 * 1024) {
          setError(`${file.name} is too large. Max size is 5MB`);
          continue;
        }

        // Convert to base64
        const base64 = await convertToBase64(file);
        newImages.push(base64);
      }

      // Add new images to existing ones
      setImages([...images, ...newImages]);
    } catch (err) {
      setError("Error uploading images. Please try again.");
      console.error(err);
    } finally {
      setUploading(false);
    }
  };

  // Remove image
  const removeImage = (index: number) => {
    const updatedImages = images.filter((_, i) => i !== index);
    setImages(updatedImages);
  };

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">
        Product Images <span className="text-red-500">*</span>
        <span className="text-xs text-gray-500 ml-2">
          (Max {maxImages} images, 5MB each)
        </span>
      </label>

      {/* Image Preview Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 mb-4">
        {images.map((image, index) => (
          <div
            key={index}
            className="relative group aspect-square rounded-lg overflow-hidden border-2 border-gray-200 hover:border-red-400 transition-colors"
          >
            <img
              src={image}
              alt={`Product ${index + 1}`}
              className="w-full h-full object-cover"
            />
            
            {/* Remove button */}
            <button
              type="button"
              onClick={() => removeImage(index)}
              className="absolute top-2 right-2 bg-red-500 text-white p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600"
            >
              <X size={16} />
            </button>

            {/* Primary badge for first image */}
            {index === 0 && (
              <div className="absolute bottom-2 left-2 bg-green-500 text-white text-xs px-2 py-1 rounded">
                Primary
              </div>
            )}
          </div>
        ))}

        {/* Upload button */}
        {images.length < maxImages && (
          <label
            htmlFor="image-upload"
            className="aspect-square rounded-lg border-2 border-dashed border-gray-300 hover:border-red-400 transition-colors cursor-pointer flex flex-col items-center justify-center bg-gray-50 hover:bg-gray-100"
          >
            {uploading ? (
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-red-500"></div>
            ) : (
              <>
                <Upload className="w-8 h-8 text-gray-400 mb-2" />
                <span className="text-sm text-gray-500">Upload</span>
              </>
            )}
            <input
              id="image-upload"
              type="file"
              accept="image/*"
              multiple
              onChange={handleImageUpload}
              className="hidden"
              disabled={uploading}
            />
          </label>
        )}
      </div>

      {/* Error message */}
      {error && (
        <p className="text-sm text-red-500 mt-2 flex items-center gap-1">
          <span>⚠️</span> {error}
        </p>
      )}

      {/* Info message */}
      {images.length === 0 && (
        <p className="text-sm text-gray-500 flex items-center gap-2">
          <ImageIcon size={16} />
          Click to upload product images (JPG, PNG, WebP)
        </p>
      )}

      {/* Image count */}
      {images.length > 0 && (
        <p className="text-sm text-gray-600 mt-2">
          {images.length} / {maxImages} images uploaded
        </p>
      )}
    </div>
  );
};

export default ImageUpload;