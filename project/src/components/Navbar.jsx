import { NavLink } from "react-router-dom";
import { ShoppingCart } from "lucide-react";
import { useSelector } from "react-redux";
import ThemeButton from "./ThemeButton";

const Navbar = () => {
  const cartItems = useSelector((state) => state.cart.cartItems || []);

  const totalItems = cartItems.reduce(
    (total, item) => total + (Number(item?.quantity) || 1),
    0
  );

  return (
    <nav className="sticky top-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg shadow-md border-b border-gray-100 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <ShoppingCart className="text-indigo-600 dark:text-indigo-400" size={32} />
          <h1 className="text-2xl font-extrabold text-gray-800 dark:text-white">
            Shop<span className="text-indigo-600 dark:text-indigo-400">Ease</span>
          </h1>
        </div>

        {/* Navigation */}
        <div className="hidden md:flex items-center gap-8 font-semibold">
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive
                ? "text-indigo-600 dark:text-indigo-400"
                : "text-gray-700 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition"
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/products"
            className={({ isActive }) =>
              isActive
                ? "text-indigo-600 dark:text-indigo-400"
                : "text-gray-700 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition"
            }
          >
            Products
          </NavLink>

          <NavLink
            to="/about"
            className={({ isActive }) =>
              isActive
                ? "text-indigo-600 dark:text-indigo-400"
                : "text-gray-700 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition"
            }
          >
            About
          </NavLink>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-4">
          {/* Theme Button */}
          <ThemeButton />

          {/* Cart */}
          <NavLink
            to="/cart"
            className="relative p-2 rounded-full bg-indigo-600 dark:bg-indigo-500 text-white hover:bg-indigo-700 dark:hover:bg-indigo-600 transition"
          >
            <ShoppingCart size={22} />

            <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-red-500 text-white text-xs flex items-center justify-center font-bold">
              {totalItems}
            </span>
          </NavLink>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
