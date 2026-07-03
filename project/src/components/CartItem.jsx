import { Minus, Plus, Trash2 } from "lucide-react";
import { useDispatch } from "react-redux";
import {
  decreaseQuantity,
  increaseQuantity,
  removeFromCart,
} from "../features/cart/cartSlice";

const CartItem = ({ item = {} }) => {
  const dispatch = useDispatch();

  const id = item?.id;
  const name = item?.name || "Product";
  const category = item?.category || "Product";
  const price = Number(item?.price) || 0;
  const quantity = Number(item?.quantity) || 1;
  const image = item?.image || "";

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-5 flex flex-col md:flex-row items-center justify-between gap-5 border border-transparent dark:border-gray-700">

      {/* Product Image */}
      <img
        src={image}
        alt={name}
        className="w-28 h-28 object-cover rounded-xl"
      />

      {/* Product Details */}
      <div className="flex-1">
        <h2 className="text-xl font-bold text-gray-800 dark:text-white">
          {name}
        </h2>

        <p className="text-gray-500 dark:text-gray-400">
          {category}
        </p>

        <h3 className="text-indigo-600 dark:text-indigo-400 text-xl font-bold mt-2">
          Rs. {price}
        </h3>
      </div>

      {/* Quantity */}
      <div className="flex items-center gap-4">

        <button
          onClick={() => dispatch(decreaseQuantity(id))}
          className="bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 p-2 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition"
        >
          <Minus size={18} />
        </button>

        <span className="font-bold text-lg dark:text-white">
          {quantity}
        </span>

        <button
          onClick={() => dispatch(increaseQuantity(id))}
          className="bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 p-2 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition"
        >
          <Plus size={18} />
        </button>

      </div>

      {/* Remove Button */}
      <button
        onClick={() => dispatch(removeFromCart(id))}
        className="bg-red-500 text-white p-3 rounded-xl hover:bg-red-600 transition"
      >
        <Trash2 size={20} />
      </button>

    </div>
  );
};

export default CartItem;
