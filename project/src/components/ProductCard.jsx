import { useState } from "react";
import { Heart, ShoppingCart, Star } from "lucide-react";
import { useDispatch } from "react-redux";
import { addToCart } from "../features/cart/cartSlice";

const ProductCard = ({ product = {} }) => {
  const dispatch = useDispatch();
  const [isWishlisted, setIsWishlisted] = useState(false);

  const name = product?.name || "Product";
  const category = product?.category || "Product";
  const price = Number(product?.price) || 0;
  const image = product?.image || "";

  const handleAddToCart = () => {
    dispatch(addToCart({
      ...product,
      name,
      category,
      price,
      image,
    }));
    alert(`${name} added to cart!`);
  };

  return (
    <div className="group bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-transparent dark:border-gray-700">
      
      {/* Product Image */}
      <div className="relative">
        <img
          src={image}
          alt={name}
          className="w-full h-60 object-cover group-hover:scale-105 transition-transform duration-300"
        />

        {/* Wishlist */}
        <button
          onClick={() => {
            const nextState = !isWishlisted;
            setIsWishlisted(nextState);
            alert(nextState ? `${name} added to wishlist!` : `${name} removed from wishlist!`);
          }}
          className="absolute top-3 right-3 bg-white dark:bg-gray-700 p-2 rounded-full shadow hover:bg-red-100 dark:hover:bg-red-950 transition cursor-pointer"
        >
          <Heart size={18} className={isWishlisted ? "text-red-500 fill-red-500" : "text-red-500"} fill={isWishlisted ? "currentColor" : "none"} />
        </button>

        {/* Category */}
        <span className="absolute bottom-3 left-3 bg-indigo-600 dark:bg-indigo-500 text-white text-xs px-3 py-1 rounded-full">
          {category}
        </span>
      </div>

      {/* Details */}
      <div className="p-5">

        <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-2">
          {name}
        </h2>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-3">
          <Star size={16} fill="#FACC15" color="#FACC15" />
          <Star size={16} fill="#FACC15" color="#FACC15" />
          <Star size={16} fill="#FACC15" color="#FACC15" />
          <Star size={16} fill="#FACC15" color="#FACC15" />
          <Star size={16} color="#D1D5DB" className="dark:text-gray-600" />

          <span className="text-sm text-gray-500 dark:text-gray-400 ml-2">
            (4.0)
          </span>
        </div>

        {/* Price */}
        <div className="flex items-center justify-between">

          <h3 className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">
            Rs. {price}
          </h3>

          <button
            onClick={handleAddToCart}
            className="flex items-center gap-2 bg-indigo-600 dark:bg-indigo-500 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 dark:hover:bg-indigo-600 transition"
          >
            <ShoppingCart size={18} />
            Add
          </button>

        </div>

      </div>
    </div>
  );
};

export default ProductCard;
