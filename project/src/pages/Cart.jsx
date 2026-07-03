import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { clearCart } from "../features/cart/cartSlice";
import CartItem from "../components/CartItem";

const Cart = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cartItems = useSelector((state) => state.cart.cartItems || []);

  const totalPrice = cartItems.reduce(
    (total, item) =>
      total + (Number(item?.price) || 0) * (Number(item?.quantity) || 1),
    0
  );

  const totalItems = cartItems.reduce(
    (total, item) => total + (Number(item?.quantity) || 1),
    0
  );

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      {/* Hero */}
      <section className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 text-white py-16">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl font-bold">
            Shopping Cart
          </h1>

          <p className="mt-4 text-lg text-gray-200">
            Review your selected products before checkout.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-12">

        {cartItems.length === 0 ? (

          <div className="text-center py-20">
            <h2 className="text-3xl font-bold text-red-500">
              Your Cart is Empty
            </h2>

            <p className="text-gray-500 dark:text-gray-400 mt-3">
              Add some amazing products to your cart.
            </p>
          </div>

        ) : (

          <div className="grid lg:grid-cols-3 gap-10">

            {/* Cart Items */}

            <div className="lg:col-span-2 space-y-6">

              {cartItems.map((item) => (
                <CartItem
                  key={item.id}
                  item={item}
                />
              ))}

            </div>

            {/* Summary */}

            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 h-fit sticky top-24 border border-transparent dark:border-gray-700">

              <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white">
                Order Summary
              </h2>

              <div className="space-y-4 text-gray-600 dark:text-gray-300">

                <div className="flex justify-between">
                  <span>Total Items</span>
                  <span className="font-semibold text-gray-800 dark:text-white">{totalItems}</span>
                </div>

                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-semibold text-gray-800 dark:text-white">Rs. {totalPrice}</span>
                </div>

                <div className="flex justify-between">
                  <span>Delivery</span>
                  <span className="text-green-600 dark:text-green-400 font-semibold">
                    FREE
                  </span>
                </div>

                <hr className="border-gray-200 dark:border-gray-700" />

                <div className="flex justify-between text-xl font-bold text-gray-800 dark:text-white">
                  <span>Total</span>
                  <span className="text-indigo-600 dark:text-indigo-400">
                    Rs. {totalPrice}
                  </span>
                </div>

              </div>

              <button
                onClick={() => {
                  dispatch(clearCart());
                  alert("Thank you for shopping with us! Your order has been placed successfully.");
                  navigate("/");
                }}
                className="w-full mt-8 bg-indigo-600 dark:bg-indigo-500 hover:bg-indigo-700 dark:hover:bg-indigo-600 text-white py-4 rounded-xl text-lg font-semibold transition duration-300"
              >
                Proceed to Checkout
              </button>

            </div>

          </div>

        )}

      </section>
    </main>
  );
};

export default Cart;
