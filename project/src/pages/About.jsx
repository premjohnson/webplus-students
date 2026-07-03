import {
  ShoppingBag,
  Users,
  Award,
  Truck,
} from "lucide-react";

const About = () => {
  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 text-white py-20">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h1 className="text-5xl font-bold mb-4">
            About ShopEase
          </h1>

          <p className="text-lg text-gray-200">
            Your trusted destination for premium shopping with
            quality products, affordable prices, and fast delivery.
          </p>
        </div>
      </section>

      {/* About Content */}
      <section className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10 items-center">

        {/* Left */}
        <div>
          <img
            src="https://images.unsplash.com/photo-1556740749-887f6717d7e4?w=900"
            alt="Shopping"
            className="rounded-3xl shadow-xl"
          />
        </div>

        {/* Right */}
        <div>
          <h2 className="text-4xl font-bold text-gray-800 dark:text-white mb-5">
            Who We Are
          </h2>

          <p className="text-gray-600 dark:text-gray-300 leading-8 mb-5">
            ShopEase is an online shopping platform built to provide
            customers with high-quality products, secure payments,
            and a smooth shopping experience.
          </p>

          <p className="text-gray-600 dark:text-gray-300 leading-8">
            Our mission is to make online shopping simple,
            affordable, and enjoyable for everyone.
          </p>
        </div>

      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-6 pb-16">

        <h2 className="text-4xl font-bold text-center mb-10 text-gray-800 dark:text-white">
          Why Choose Us?
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg text-center hover:-translate-y-2 transition border border-transparent dark:border-gray-700">
            <ShoppingBag
              className="mx-auto text-indigo-600 dark:text-indigo-400"
              size={45}
            />

            <h3 className="text-xl font-bold mt-4 text-gray-800 dark:text-white">
              Premium Products
            </h3>

            <p className="text-gray-500 dark:text-gray-400 mt-2">
              Carefully selected products from trusted brands.
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg text-center hover:-translate-y-2 transition border border-transparent dark:border-gray-700">
            <Users
              className="mx-auto text-green-600 dark:text-green-400"
              size={45}
            />

            <h3 className="text-xl font-bold mt-4 text-gray-800 dark:text-white">
              Happy Customers
            </h3>

            <p className="text-gray-500 dark:text-gray-400 mt-2">
              Thousands of satisfied customers worldwide.
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg text-center hover:-translate-y-2 transition border border-transparent dark:border-gray-700">
            <Award
              className="mx-auto text-yellow-500 dark:text-yellow-400"
              size={45}
            />

            <h3 className="text-xl font-bold mt-4 text-gray-800 dark:text-white">
              Best Quality
            </h3>

            <p className="text-gray-500 dark:text-gray-400 mt-2">
              Quality products with affordable pricing.
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg text-center hover:-translate-y-2 transition border border-transparent dark:border-gray-700">
            <Truck
              className="mx-auto text-pink-600 dark:text-pink-400"
              size={45}
            />

            <h3 className="text-xl font-bold mt-4 text-gray-800 dark:text-white">
              Fast Delivery
            </h3>

            <p className="text-gray-500 dark:text-gray-400 mt-2">
              Quick and reliable delivery to your doorstep.
            </p>
          </div>

        </div>

      </section>
    </main>
  );
};

export default About;