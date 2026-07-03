import { useState } from "react";

import SearchBar from "../components/SearchBar";
import ProductList from "../components/ProductList";

const Products = () => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      {/* Hero Banner */}
      <section className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl font-bold mb-4">
            Our Products
          </h1>

          <p className="text-lg text-gray-200">
            Browse our latest collections and find the perfect product for you.
          </p>
        </div>
      </section>

      {/* Search Section */}
      <SearchBar
        search={search}
        setSearch={setSearch}
        category={category}
        setCategory={setCategory}
      />

      {/* Product List */}
      <ProductList
        search={search}
        category={category}
      />
    </main>
  );
};

export default Products;