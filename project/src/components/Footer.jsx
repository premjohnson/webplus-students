import {
  ShoppingBag,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
  FaGithub,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-16">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

        {/* Brand */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <ShoppingBag className="text-indigo-500" size={32} />

            <h1 className="text-3xl font-bold text-white">
              Shop<span className="text-indigo-500">Ease</span>
            </h1>
          </div>

          <p className="text-sm leading-7">
            ShopEase is your one-stop destination for premium products,
            unbeatable prices, and a seamless online shopping experience.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="text-xl font-semibold text-white mb-4">
            Quick Links
          </h2>

          <ul className="space-y-3">
            <li className="cursor-pointer hover:text-indigo-400 transition">
              Home
            </li>

            <li className="cursor-pointer hover:text-indigo-400 transition">
              Products
            </li>

            <li className="cursor-pointer hover:text-indigo-400 transition">
              Cart
            </li>

            <li className="cursor-pointer hover:text-indigo-400 transition">
              About
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h2 className="text-xl font-semibold text-white mb-4">
            Contact Us
          </h2>

          <div className="space-y-4">

            <div className="flex items-center gap-3">
              <Phone className="text-indigo-500" size={18} />
              <span>+91 98765 43210</span>
            </div>

            <div className="flex items-center gap-3">
              <Mail className="text-indigo-500" size={18} />
              <span>support@shopease.com</span>
            </div>

            <div className="flex items-center gap-3">
              <MapPin className="text-indigo-500" size={18} />
              <span>Hyderabad, India</span>
            </div>

          </div>
        </div>

        {/* Social Media */}
        <div>
          <h2 className="text-xl font-semibold text-white mb-4">
            Follow Us
          </h2>

          <div className="flex gap-4">

            <button className="p-3 rounded-full bg-gray-800 hover:bg-blue-600 transition">
              <FaFacebookF size={18} />
            </button>

            <button className="p-3 rounded-full bg-gray-800 hover:bg-pink-600 transition">
              <FaInstagram size={18} />
            </button>

            <button className="p-3 rounded-full bg-gray-800 hover:bg-sky-500 transition">
              <FaTwitter size={18} />
            </button>

            <button className="p-3 rounded-full bg-gray-800 hover:bg-blue-700 transition">
              <FaLinkedinIn size={18} />
            </button>

            <button className="p-3 rounded-full bg-gray-800 hover:bg-gray-600 transition">
              <FaGithub size={18} />
            </button>

          </div>
        </div>

      </div>

      {/* Bottom */}
      <div className="border-t border-gray-700 py-5 text-center text-sm text-gray-400">
        (c) {new Date().getFullYear()} ShopEase. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
