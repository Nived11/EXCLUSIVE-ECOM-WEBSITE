import { useState, useEffect } from 'react';

const BannerSection = () => {
  const [timeLeft, setTimeLeft] = useState({
    hours: 23,
    days: 5,
    minutes: 59,
    seconds: 35,
  });

  // Countdown timer
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { days, hours, minutes, seconds } = prev;
        
        if (seconds > 0) {
          seconds--;
        } else {
          seconds = 59;
          if (minutes > 0) {
            minutes--;
          } else {
            minutes = 59;
            if (hours > 0) {
              hours--;
            } else {
              hours = 23;
              if (days > 0) {
                days--;
              }
            }
          }
        }
        
        return { days, hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
        <div className="max-w-7xl mx-auto  p-2 md:p-0 mt-10 ">

      <div className="bg-black rounded-lg overflow-hidden relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center min-h-[400px]">
          {/* Left Content */}
          <div className="p-8 lg:p-16 z-10">
            <span className="text-green-500 font-semibold text-sm mb-4 block">
              Categories
            </span>
            <h2 className="text-white text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-8">
              Enhance Your<br />Music Experience
            </h2>

            {/* Countdown Timer */}
            <div className="flex gap-3 sm:gap-4 mb-8">
              <div className="bg-white rounded-full w-16 h-16 sm:w-20 sm:h-20 flex flex-col items-center justify-center">
                <div className="text-lg sm:text-xl font-bold">{String(timeLeft.hours).padStart(2, '0')}</div>
                <div className="text-xs text-gray-600">Hours</div>
              </div>
              <div className="bg-white rounded-full w-16 h-16 sm:w-20 sm:h-20 flex flex-col items-center justify-center">
                <div className="text-lg sm:text-xl font-bold">{String(timeLeft.days).padStart(2, '0')}</div>
                <div className="text-xs text-gray-600">Days</div>
              </div>
              <div className="bg-white rounded-full w-16 h-16 sm:w-20 sm:h-20 flex flex-col items-center justify-center">
                <div className="text-lg sm:text-xl font-bold">{String(timeLeft.minutes).padStart(2, '0')}</div>
                <div className="text-xs text-gray-600">Minutes</div>
              </div>
              <div className="bg-white rounded-full w-16 h-16 sm:w-20 sm:h-20 flex flex-col items-center justify-center">
                <div className="text-lg sm:text-xl font-bold">{String(timeLeft.seconds).padStart(2, '0')}</div>
                <div className="text-xs text-gray-600">Seconds</div>
              </div>
            </div>

            {/* Buy Now Button */}
            <button className="bg-green-500 hover:bg-green-600 text-white font-semibold px-8 py-3 sm:px-12 sm:py-4 rounded transition text-sm sm:text-base">
              Buy Now!
            </button>
          </div>

          {/* Right Image */}
          <div className="relative h-full flex items-center justify-center p-8 lg:p-0">
            {/* Glow Effect */}
            <div className="absolute inset-0 bg-gradient-radial from-gray-600/30 to-transparent blur-3xl"></div>
            
            {/* Speaker Image */}
            <img
              src="https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&q=80"
              alt="JBL Speaker"
              className="relative z-10 w-full max-w-md object-contain drop-shadow-2xl"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default BannerSection;