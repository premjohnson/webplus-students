import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ShoppingBag, Truck, ShieldCheck, Headphones } from "lucide-react";
import SearchBar from "../components/SearchBar";
import ProductList from "../components/ProductList";

const Home = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 text-white">
        <div className="max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 items-center gap-12">
          
          {/* Left Content */}
          <div>
            <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">
              Discover Amazing
              <span className="block text-yellow-300">
                Shopping Deals
              </span>
            </h1>

            <p className="mt-6 text-lg text-gray-100 leading-8">
              Shop from thousands of premium products with exciting offers,
              fast delivery, and secure payments.
            </p>

            <div className="flex gap-4 mt-8">
              <button
                onClick={() => navigate("/products")}
                className="bg-white text-indigo-600 px-8 py-3 rounded-xl font-semibold hover:scale-105 transition cursor-pointer"
              >
                Shop Now
              </button>

              <button
                onClick={() => navigate("/about")}
                className="border border-white px-8 py-3 rounded-xl hover:bg-white hover:text-indigo-600 transition cursor-pointer"
              >
                Learn More
              </button>
            </div>
          </div>

          {/* Right Content */}
          <div className="flex justify-center">
            <img
              src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700"
              alt="Shopping"
              className="rounded-3xl shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 text-center hover:-translate-y-2 transition border border-transparent dark:border-gray-700">
            <ShoppingBag className="mx-auto text-indigo-600 dark:text-indigo-400" size={40} />
            <h3 className="font-bold text-xl mt-4 text-gray-800 dark:text-white">1000+ Products</h3>
            <p className="text-gray-500 dark:text-gray-400 mt-2">
              Wide variety of premium brands.
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 text-center hover:-translate-y-2 transition border border-transparent dark:border-gray-700">
            <Truck className="mx-auto text-green-600 dark:text-green-400" size={40} />
            <h3 className="font-bold text-xl mt-4 text-gray-800 dark:text-white">Free Delivery</h3>
            <p className="text-gray-500 dark:text-gray-400 mt-2">
              Fast delivery on eligible orders.
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 text-center hover:-translate-y-2 transition border border-transparent dark:border-gray-700">
            <ShieldCheck className="mx-auto text-blue-600 dark:text-blue-400" size={40} />
            <h3 className="font-bold text-xl mt-4 text-gray-800 dark:text-white">Secure Payment</h3>
            <p className="text-gray-500 dark:text-gray-400 mt-2">
              100% safe and secure checkout.
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 text-center hover:-translate-y-2 transition border border-transparent dark:border-gray-700">
            <Headphones className="mx-auto text-pink-600 dark:text-pink-400" size={40} />
            <h3 className="font-bold text-xl mt-4 text-gray-800 dark:text-white">24/7 Support</h3>
            <p className="text-gray-500 dark:text-gray-400 mt-2">
              Dedicated customer assistance.
            </p>
          </div>

        </div>
      </section>

      {/* Search */}
      <SearchBar
        search={search}
        setSearch={setSearch}
        category={category}
        setCategory={setCategory}
      />

      {/* Products */}
      <ProductList
        search={search}
        category={category}
      />
    </>
  );
};

export default Home;
