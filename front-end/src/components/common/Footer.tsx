import { Send, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";
import Qrcode from "../../assets/Qrcode.png";
import playstore from "../../assets/Playstore.png";
import Appstore from "../../assets/Appstore.png";

const Footer = () => {
  return (
    <footer className="bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Exclusive Section */}
          <div>
            <h3 className="text-xl font-bold mb-4">Exclusive</h3>
            <p className="text-lg font-semibold mb-4">Subscribe</p>
            <p className="text-sm mb-4">Get 10% off your first order</p>
            <div className="relative">
              <input
                type="email"
                placeholder="Enter your email"
                className="bg-transparent border border-white rounded px-4 py-2 pr-12 w-full text-sm focus:outline-none focus:border-gray-400"
              />
              <button className="absolute right-3 top-1/2 transform -translate-y-1/2 hover:text-gray-400 transition">
                <Send className="w-5 h-5 rotate-45" />
              </button>
            </div>
          </div>

          {/* Support Section */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Support</h3>
            <ul className="space-y-3 text-sm">
              <li>
                111 Bijoy sarani, Dhaka,
                <br />
                DH 1515, Bangladesh.
              </li>
              <li>exclusive@gmail.com</li>
              <li>+88015-88888-0999</li>
            </ul>
          </div>

          {/* Account Section */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Account</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a href="#" className="hover:text-gray-400 transition">
                  My Account
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gray-400 transition">
                  Login / Register
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gray-400 transition">
                  Cart
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gray-400 transition">
                  Wishlist
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gray-400 transition">
                  Shop
                </a>
              </li>
            </ul>
          </div>

          {/* Quick Link Section */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Link</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a href="#" className="hover:text-gray-400 transition">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gray-400 transition">
                  Terms Of Use
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gray-400 transition">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gray-400 transition">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Download App Section */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Download App</h3>
            <p className="text-xs text-gray-400 mb-3">
              Save $3 with App New User Only
            </p>

            <div className="flex items-center gap-3 mb-4">
              {/* QR Code */}
              <div className="w-20 h-20 bg-white  rounded-md flex items-center justify-center">
                <img
                  src={Qrcode}
                  alt="QR Code"
                  className="w-full h-full object-contain"
                />
              </div>

              {/* App Store Buttons */}
              <div className="flex flex-col gap-2">
                <div className=" rounded-md flex items-center justify-center h-[30px] w-[100px]">
                  <img
                    src={playstore}
                    alt="Get it on Google Play"
                    className="w-auto h-auto object-contain"
                  />
                </div>
                <div className="rounded-md flex items-center justify-center  h-[22px] w-[90px]">
                  <img
                    src={Appstore}
                    alt="Download on App Store"
                    className="w-auto h-auto object-contain"
                  />
                </div>
              </div>
            </div>

            <div className="flex gap-4 mt-4">
              <a href="#" className="hover:text-gray-400 transition">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-gray-400 transition">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-gray-400 transition">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-gray-400 transition">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 py-4 text-center text-sm text-gray-500">
          <p>© Copyright Exclusive 2025. All right reserved</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
