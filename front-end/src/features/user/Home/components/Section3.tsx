import { ChevronLeft, ChevronRight, Smartphone, Monitor, Watch, Camera, Headphones, Gamepad2 } from 'lucide-react';
import { useState } from 'react';

const Section3 = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const categories = [
    {
      id: 1,
      name: 'Phones',
      icon: Smartphone,
      isActive: false,
    },
    {
      id: 2,
      name: 'Computers',
      icon: Monitor,
      isActive: false,
    },
    {
      id: 3,
      name: 'SmartWatch',
      icon: Watch,
      isActive: false,
    },
    {
      id: 4,
      name: 'Camera',
      icon: Camera,
      isActive: true,
    },
    {
      id: 5,
      name: 'HeadPhones',
      icon: Headphones,
      isActive: false,
    },
    {
      id: 6,
      name: 'Gaming',
      icon: Gamepad2,
      isActive: false,
    },
    {
      id: 7,
      name: 'Phones',
      icon: Smartphone,
      isActive: false,
    },
    {
      id: 8,
      name: 'Computers',
      icon: Monitor,
      isActive: false,
    },
  ];

  const nextCategory = () => {
    if (currentIndex < categories.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const prevCategory = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  return (
    <div className="max-w-7xl mx-auto  p-2 md:p-0 mt-10">
      {/* Header Section */}
      <div className="mb-8">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-4 h-8 bg-red-500 rounded"></div>
          <span className="text-red-500 font-semibold">Categories</span>
        </div>

        <div className="flex items-center justify-between">
          <h2 className="text-3xl lg:text-2xl font-bold">Browse By Category</h2>

          {/* Navigation Arrows */}
          <div className="flex space-x-2">
            <button
              onClick={prevCategory}
              disabled={currentIndex === 0}
              className="w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center transition"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={nextCategory}
              disabled={currentIndex >= categories.length - 1}
              className="w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center transition"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Categories Grid */}
      <div className="overflow-hidden mb-8">
        <div
          className="flex transition-transform duration-500 ease-in-out gap-4"
          style={{ transform: `translateX(-${currentIndex * 180}px)` }}
        >
          {categories.map((category) => {
            const IconComponent = category.icon;
            return (
              <div
                key={category.id}
                className="w-[170px] flex-shrink-0"
              >
                <button
                  className={`w-full h-36 rounded-lg border-2 flex flex-col items-center justify-center space-y-3 transition-all hover:shadow-lg ${
                    category.isActive
                      ? 'bg-red-500 border-red-500 text-white'
                      : 'bg-white border-gray-200 text-black hover:bg-red-500 hover:border-red-500 hover:text-white'
                  }`}
                >
                  <IconComponent className="w-12 h-12" strokeWidth={1.5} />
                  <span className="font-medium text-sm">{category.name}</span>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Border */}
      <div className="w-full border-t border-gray-300 mt-16"></div>
    </div>
  );
};

export default Section3;