import { ChevronRight, ChevronLeft } from 'lucide-react';
import { useState, useEffect } from 'react';

const Section1 = () => {
    const [currentSlide, setCurrentSlide] = useState(0);

  const categories = [
    { name: "Woman's Fashion", hasSubmenu: true },
    { name: "Men's Fashion", hasSubmenu: true },
    { name: "Electronics", hasSubmenu: false },
    { name: "Home & Lifestyle", hasSubmenu: false },
    { name: "Medicine", hasSubmenu: false },
    { name: "Sports & Outdoor", hasSubmenu: false },
    { name: "Baby's & Toys", hasSubmenu: false },
    { name: "Groceries & Pets", hasSubmenu: false },
    { name: "Health & Beauty", hasSubmenu: false },
  ];

  const slides = [
    {
      id: 1,
      brand: "iPhone 14 Series",
      title: "Up to 10% off Voucher",
      image: "https://images.unsplash.com/photo-1678652197831-2d180705cd2c?w=800&q=80",
      bgColor: "bg-black",
    },
    {
      id: 2,
      brand: "Samsung Galaxy",
      title: "Summer Sale 20% Off",
      image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=800&q=80",
      bgColor: "bg-gradient-to-r from-purple-900 to-indigo-900",
    },
    {
      id: 3,
      brand: "MacBook Pro",
      title: "Get 15% Discount",
      image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&q=80",
      bgColor: "bg-gradient-to-r from-gray-900 to-gray-700",
    },
    {
      id: 4,
      brand: "AirPods Max",
      title: "Limited Time Offer",
      image: "https://images.unsplash.com/photo-1625254207152-34ee5c5b6f29?w=800&q=80",
      bgColor: "bg-gradient-to-r from-blue-900 to-cyan-900",
    },
  ];

  // Auto-advance carousel
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4000);

    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index:any) => {
    setCurrentSlide(index);
  };
    return (
        <div className="max-w-7xl mx-auto  p-2 md:p-0 ">
        <div className="flex flex-col lg:flex-row gap-6 py-6 lg:py-10">
          {/* Left Sidebar - Categories */}
          <aside className="w-full lg:w-64 flex-shrink-0">
            <div className="bg-white border-r border-gray-200 lg:border-r-0">
             
                {categories.map((category, index) => (
                  <button
                    key={index}
                    className="w-full border-r border-gray-300 flex items-center justify-between px-4 py-[10px] text-left text-gray-700 hover:bg-gray-50 transition-colors group"
                  >
                    <span className="text-sm lg:text-base">{category.name}</span>
                    {category.hasSubmenu && (
                      <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-gray-600" />
                    )}
                  </button>
                ))}

            </div>
          </aside>

          {/* Right Side - Carousel */}
          <div className="flex-1 relative overflow-hidden rounded-lg">
            <div className="relative h-64 sm:h-80 lg:h-[400px]">
              {slides.map((slide, index) => (
                <div
                  key={slide.id}
                  className={`absolute inset-0 transition-all duration-700 ease-in-out ${
                    index === currentSlide
                      ? 'opacity-100 translate-x-0'
                      : index < currentSlide
                      ? 'opacity-0 -translate-x-full'
                      : 'opacity-0 translate-x-full'
                  }`}
                >
                  <div className={`w-full h-full ${slide.bgColor} flex items-center justify-between px-8 lg:px-16`}>
                    {/* Left Content */}
                    <div className="text-white z-10 max-w-md">
                      <div className="flex items-center space-x-4 mb-4 lg:mb-6">
                        <svg className="w-8 h-8 lg:w-12 lg:h-12" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M18.71 19.5C17.88 20.74 17 21.95 15.66 21.97C14.32 22 13.89 21.18 12.37 21.18C10.84 21.18 10.37 21.95 9.09997 22C7.78997 22.05 6.79997 20.68 5.95997 19.47C4.24997 17 2.93997 12.45 4.69997 9.39C5.56997 7.87 7.12997 6.91 8.81997 6.88C10.1 6.86 11.32 7.75 12.11 7.75C12.89 7.75 14.37 6.68 15.92 6.84C16.57 6.87 18.39 7.1 19.56 8.82C19.47 8.88 17.39 10.1 17.41 12.63C17.44 15.65 20.06 16.66 20.09 16.67C20.06 16.74 19.67 18.11 18.71 19.5ZM13 3.5C13.73 2.67 14.94 2.04 15.94 2C16.07 3.17 15.6 4.35 14.9 5.19C14.21 6.04 13.07 6.7 11.95 6.61C11.8 5.46 12.36 4.26 13 3.5Z"/>
                        </svg>
                        <span className="text-sm lg:text-base font-medium">{slide.brand}</span>
                      </div>
                      <h2 className="text-2xl sm:text-3xl lg:text-5xl font-bold leading-tight mb-4 lg:mb-6">
                        {slide.title}
                      </h2>
                      <button className="flex items-center space-x-2 text-sm lg:text-base font-medium hover:underline underline-offset-4">
                        <span>Shop Now</span>
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </div>

                    {/* Right Image */}
                    <div className="hidden md:block flex-shrink-0">
                      <img
                        src={slide.image}
                        alt={slide.brand}
                        className="h-64 lg:h-80 w-auto object-contain drop-shadow-2xl"
                      />
                    </div>
                  </div>
                </div>
              ))}

              {/* Navigation Arrows */}
              <button
                onClick={prevSlide}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white p-2 rounded-full transition-all z-20"
              >
                <ChevronLeft className="w-5 h-5 lg:w-6 lg:h-6" />
              </button>
              <button
                onClick={nextSlide}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white p-2 rounded-full transition-all z-20"
              >
                <ChevronRight className="w-5 h-5 lg:w-6 lg:h-6" />
              </button>

              {/* Dots Indicator */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2 z-20">
                {slides.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goToSlide(index)}
                    className={`h-2 lg:h-3 rounded-full transition-all ${
                      index === currentSlide
                        ? 'bg-red-500 w-6 lg:w-8'
                        : 'bg-white/50 w-2 lg:w-3 hover:bg-white/70'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

    )
};

export default Section1