import ProductCard from "./ProductCard";
import products from "../data/products";

const ProductList = ({
  search = "",
  category = "All",
}) => {

  const filteredProducts = products.filter((product) => {

    // Search Filter
    const productName = String(product?.name || "");
    const productCategory = String(product?.category || "");
    const searchText = String(search || "");
    const selectedCategory = String(category || "All");

    const matchesSearch = productName
      .toLowerCase()
      .includes(searchText.toLowerCase());

    // Category Filter
    const matchesCategory =
      selectedCategory === "All"
        ? true
        : productCategory === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <section className="max-w-7xl mx-auto px-6 py-12">

      {/* Heading */}
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-gray-800">
          Our <span className="text-indigo-600">Products</span>
        </h1>

        <p className="text-gray-500 mt-3">
          Discover amazing products at the best prices.
        </p>
      </div>

      {/* No Products Found */}
      {filteredProducts.length === 0 ? (
        <div className="text-center py-20">
          <h2 className="text-3xl font-bold text-red-500">
            No Products Found
          </h2>

          <p className="text-gray-500 mt-3">
            Try searching with another product name.
          </p>
        </div>
      ) : (

        /* Product Grid */
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product?.id || product?.name}
              product={product}
            />
          ))}
        </div>

      )}

    </section>
  );
};

export default ProductList;
