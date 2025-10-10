import {
  Search,
  Heart,
  ShoppingCart,
  User,
  ChevronDown,
  ShoppingBag,
  CircleX,
  Star,
  LogOut,
} from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import { type RootState } from "../../store";
import { useAuth } from "../../context/AuthContext";

const Header = () => {
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState("English");

  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();

  // ✅ Redux cart
  const cartItems = useSelector((state: RootState) => state.cart.items);
  const cartCount = cartItems.length;

  const languageRef = useRef<HTMLDivElement>(null);
  const userMenuRef = useRef<HTMLDivElement>(null);

  const languages = [
    "English",
    "Spanish",
    "Malayalam",
    "French",
    "German",
    "Hindi",
    "Chinese",
    "Arabic",
  ];

  useEffect(() => {
    const handleClickOutside = (event: any) => {
      if (languageRef.current && !languageRef.current.contains(event.target)) {
        setIsLanguageOpen(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setIsUserMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleLanguageSelect = (language: string) => {
    setSelectedLanguage(language);
    setIsLanguageOpen(false);
  };

  const handleAddToCart = () => {
    if (!user) {
      navigate("/signup");
      return;
    }
    navigate("/cart");
  };

  const handleWishlist = () => {
    if (!user) {
      navigate("/signup");
      return;
    }
    navigate("/wishlist");
  };

  const isActive = (path: string) =>
    location.pathname === path
      ? "border-b-2 border-black"
      : "hover:border-b-2 border-gray-300";

  return (
    <header className="w-full fixed top-0 left-0 z-50">
      {/* Top Banner */}
      <div className="bg-black text-white py-2 px-4 text-sm">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex-1 hidden sm:block"></div>
          <p className="text-center text-xs sm:text-sm flex-1 sm:flex-none">
            <span className="hidden sm:inline">
              Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%!{" "}
            </span>
            <span className="sm:hidden">Summer Sale - OFF 50%! </span>
            <a href="#" className="font-semibold underline ml-1 sm:ml-2">
              ShopNow
            </a>
          </p>
          <div className="flex-1 flex justify-end">
            <div className="relative" ref={languageRef}>
              <button
                onClick={() => setIsLanguageOpen(!isLanguageOpen)}
                className="flex items-center space-x-1 hover:text-gray-300 transition whitespace-nowrap text-xs sm:text-sm"
              >
                <span className="hidden sm:inline">{selectedLanguage}</span>
                <span className="sm:hidden">
                  {selectedLanguage.substring(0, 2)}
                </span>
                <ChevronDown className="w-3 h-3 sm:w-4 sm:h-4" />
              </button>

              {isLanguageOpen && (
                <div className="absolute right-0 mt-2 bg-white text-black rounded shadow-lg py-2 w-32 sm:w-40 z-50">
                  {languages.map((language) => (
                    <button
                      key={language}
                      onClick={() => handleLanguageSelect(language)}
                      className="block w-full text-left px-4 py-2 hover:bg-gray-300 transition border-b border-black/10 text-sm"
                    >
                      {language}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="bg-white border-b">
        <div className="mx-auto px-4 sm:px-6 lg:px-[8%] py-4 flex items-center justify-between">
          {/* Logo */}
          <div className="text-xl sm:text-2xl font-bold">
            <a href="/" onClick={() => navigate("/")}>
              Exclusive
            </a>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => navigate("/")}
              className={`font-semibold text-gray-900 transition pb-1 ${isActive(
                "/"
              )}`}
            >
              Home
            </button>
            <button
              onClick={() => navigate("/contact")}
              className={`font-semibold text-gray-900 transition pb-1 ${isActive(
                "/contact"
              )}`}
            >
              Contact
            </button>
            <button
              onClick={() => navigate("/about")}
              className={`font-semibold text-gray-900 transition pb-1 ${isActive(
                "/about"
              )}`}
            >
              About
            </button>
            {!user && (
              <button
                onClick={() => navigate("/signup")}
                className={`font-semibold text-gray-900 transition pb-1 ${isActive(
                  "/signup"
                )}`}
              >
                Sign Up
              </button>
            )}
          </nav>

          {/* Right Section */}
          <div className="flex items-center space-x-3 sm:space-x-6 lg:space-x-10">
            {/* Search Bar - Desktop */}
            <div className="relative hidden lg:block">
              <input
                type="text"
                placeholder="What are you looking for?"
                className="bg-gray-200 border border-gray-300 pl-4 pr-10 py-2 rounded text-sm w-64 focus:outline-none focus:ring-1 focus:ring-gray-500"
              />
              <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-600" />
            </div>

            {/* Search Icon - Mobile/Tablet */}
            <button className="lg:hidden hover:text-gray-600 transition">
              <Search className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>

            {/* Icons */}
            <button onClick={handleWishlist} className="relative hover:text-gray-600 transition">
              <Heart className="w-5 h-5 sm:w-6 sm:h-6" />
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-4 h-4 sm:w-5 sm:h-5 flex items-center justify-center">
                2
              </span>
            </button>

            <button onClick={handleAddToCart} className="relative hover:text-gray-600 transition">
              <ShoppingCart className="w-5 h-5 sm:w-6 sm:h-6" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-4 h-4 sm:w-5 sm:h-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>

            {user ? (
              <div className="relative hidden sm:block" ref={userMenuRef}>
                <button
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className={`transition rounded-full p-1 ${
                    isUserMenuOpen ? "text-white bg-red-500" : "hover:text-white hover:bg-red-500"
                  }`}
                >
                  <User className="w-5 h-5 sm:w-6 sm:h-6" />
                </button>

                {isUserMenuOpen && (
                  <div className="absolute right-0 mt-2 bg-black/80 backdrop-blur-[20px] text-gray-100 rounded-[4px] shadow-lg py-2 w-56 border border-white/30 z-50">
                    <a href="/myaccount" className="flex items-center space-x-3 px-4 py-3 hover:bg-white/20 transition" onClick={() => setIsUserMenuOpen(false)}>
                      <User className="w-5 h-5" />
                      <span>Manage My Account</span>
                    </a>
                    <a href="#" className="flex items-center space-x-3 px-4 py-3 hover:bg-white/20 transition" onClick={() => setIsUserMenuOpen(false)}>
                      <ShoppingBag className="w-5 h-5" />
                      <span>My Order</span>
                    </a>
                    <a href="#" className="flex items-center space-x-3 px-4 py-3 hover:bg-white/20 transition" onClick={() => setIsUserMenuOpen(false)}>
                      <CircleX className="w-5 h-5" />
                      <span>My Cancellations</span>
                    </a>
                    <a href="#" className="flex items-center space-x-3 px-4 py-3 hover:bg-white/20 transition" onClick={() => setIsUserMenuOpen(false)}>
                      <Star className="w-5 h-5" />
                      <span>My Reviews</span>
                    </a>
                    <button onClick={logout} className="flex items-center space-x-3 px-4 py-3 hover:bg-white/20 transition">
                      <LogOut className="w-5 h-5" />
                      <span>Logout</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center space-x-4"></div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
