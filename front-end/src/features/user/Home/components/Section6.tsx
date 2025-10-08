const Section7 = () => {
  return (
       <div className="max-w-7xl mx-auto  p-2 md:p-0 mt-10 ">

      {/* Header Section */}
      <div className="mb-8">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-4 h-8 bg-red-500 rounded"></div>
          <span className="text-red-500 font-semibold">Featured</span>
        </div>
        <h2 className="text-3xl lg:text-4xl font-bold">New Arrival</h2>
      </div>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
        {/* Left Large Card - PlayStation 5 */}
        <div className="relative bg-black rounded-lg overflow-hidden min-h-[400px] lg:min-h-[600px] flex items-end">
          {/* Background Image */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent">
            <img
              src="https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=800&q=80"
              alt="PlayStation 5"
              className="w-full h-full object-cover opacity-80"
            />
          </div>

          {/* Content */}
          <div className="relative z-10 p-6 lg:p-8 text-white">
            <h3 className="text-2xl lg:text-3xl font-bold mb-3">PlayStation 5</h3>
            <p className="text-gray-300 text-sm lg:text-base mb-4 max-w-md">
              Black and White version of the PS5 coming out on sale.
            </p>
            <button className="text-white font-semibold underline underline-offset-4 hover:text-gray-300 transition">
              Shop Now
            </button>
          </div>
        </div>

        {/* Right Column - 3 Cards */}
        <div className="grid grid-rows-2 gap-4 lg:gap-6">
          {/* Top Card - Women's Collections */}
          <div className="relative bg-black rounded-lg overflow-hidden min-h-[200px] lg:min-h-[290px] flex items-end">
            {/* Background Image */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent">
              <img
                src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80"
                alt="Women's Collections"
                className="w-full h-full object-cover opacity-80"
              />
            </div>

            {/* Content */}
            <div className="relative z-10 p-6 lg:p-8 text-white">
              <h3 className="text-2xl lg:text-3xl font-bold mb-3">Women's Collections</h3>
              <p className="text-gray-300 text-sm lg:text-base mb-4 max-w-xs">
                Featured woman collections that give you another vibe.
              </p>
              <button className="text-white font-semibold underline underline-offset-4 hover:text-gray-300 transition">
                Shop Now
              </button>
            </div>
          </div>

          {/* Bottom Row - 2 Small Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-6">
            {/* Speakers Card */}
            <div className="relative bg-black rounded-lg overflow-hidden min-h-[200px] lg:min-h-[280px] flex items-end">
              {/* Background Image */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent">
                <img
                  src="https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500&q=80"
                  alt="Speakers"
                  className="w-full h-full object-cover opacity-80"
                />
              </div>

              {/* Content */}
              <div className="relative z-10 p-6 text-white">
                <h3 className="text-xl lg:text-2xl font-bold mb-2">Speakers</h3>
                <p className="text-gray-300 text-sm mb-3">
                  Amazon wireless speakers
                </p>
                <button className="text-white font-semibold underline underline-offset-4 hover:text-gray-300 transition text-sm">
                  Shop Now
                </button>
              </div>
            </div>

            {/* Perfume Card */}
            <div className="relative bg-black rounded-lg overflow-hidden min-h-[200px] lg:min-h-[280px] flex items-end">
              {/* Background Image */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent">
                <img
                  src="https://images.unsplash.com/photo-1541643600914-78b084683601?w=500&q=80"
                  alt="Perfume"
                  className="w-full h-full object-cover opacity-80"
                />
              </div>

              {/* Content */}
              <div className="relative z-10 p-6 text-white">
                <h3 className="text-xl lg:text-2xl font-bold mb-2">Perfume</h3>
                <p className="text-gray-300 text-sm mb-3">
                  GUCCI INTENSE OUD EDP
                </p>
                <button className="text-white font-semibold underline underline-offset-4 hover:text-gray-300 transition text-sm">
                  Shop Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Border */}
      <div className="w-full border-t border-gray-300 mt-12"></div>
    </div>
  );
};

export default Section7;