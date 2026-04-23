import React from "react";
import Navbar from "../components/Navbar";
import { ArrowRight, Trash2, Plus, Minus } from "lucide-react";
import usecart from "../Products/cart";

const Cart = () => {
  const cart = usecart((state) => state.cart);
  const removeCart = usecart((state) => state.removeCart);
  const increaseQuantity = usecart((state) => state.increaseQuantity);
  const decreaseQuantity = usecart((state) => state.decreaseQuantity);
  const clearCart = usecart((state) => state.clearCart);

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const shipping = subtotal > 5000 ? 0 : 199;
  const total = subtotal + shipping;

  return (
    <div>
      <Navbar />

      {/* Step indicator */}
      <div className="mt-36 w-full flex items-center justify-center gap-2">
        <div className="flex items-center gap-2">
          <div className="h-6 w-6 rounded-full bg-gray-900 flex items-center justify-center text-white text-xs">
            1
          </div>
          <p className="text-sm font-semibold text-gray-900">Cart</p>
        </div>
        <ArrowRight size={16} className="text-gray-400" />
        <div className="flex items-center gap-2">
          <div className="h-6 w-6 rounded-full border-2 border-gray-300 flex items-center justify-center text-gray-400 text-xs">
            2
          </div>
          <p className="text-sm text-gray-400">Checkout</p>
        </div>
        <ArrowRight size={16} className="text-gray-400" />
        <div className="flex items-center gap-2">
          <div className="h-6 w-6 rounded-full border-2 border-gray-300 flex items-center justify-center text-gray-400 text-xs">
            3
          </div>
          <p className="text-sm text-gray-400">Payment</p>
        </div>
      </div>

      {/* Empty cart */}
      {cart.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-32 text-gray-400">
          <p className="text-lg font-medium">Your cart is empty</p>
          <p className="text-sm mt-1">Go back and add some products</p>
        </div>
      ) : (
        <div className="flex mx-10 gap-6 mt-10">
          {/* Cart products */}
          <div className="w-[60%] bg-white border border-gray-200 rounded-xl overflow-hidden">
            {/* Cart header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
              <p className="font-semibold text-gray-900">
                Cart{" "}
                <span className="text-sm text-gray-400 font-normal bg-gray-100 px-2 py-0.5 rounded-full ml-1">
                  {cart.length}
                </span>
              </p>
              <button
                onClick={clearCart}
                className="text-sm text-red-500 hover:text-red-600 transition-colors"
              >
                Remove all
              </button>
            </div>

            {/* Column labels */}
            <div className="grid grid-cols-[2fr_1fr_1fr_auto] px-6 py-2 text-xs text-gray-400 uppercase tracking-wider border-b border-gray-100">
              <span>Product</span>
              <span className="text-center">Quantity</span>
              <span className="text-center">Price</span>
              <span></span>
            </div>

            {/* Cart items */}
            {cart.map((item) => (
              <div
                key={item.name}
                className="grid grid-cols-[2fr_1fr_1fr_auto] items-center px-6 py-4 border-b border-gray-100 last:border-b-0"
              >
                {/* Product info */}
                <div className="flex items-center gap-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 rounded-lg object-cover bg-gray-50"
                  />
                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      {item.name}
                    </p>
                    <p className="text-xs text-gray-400 mt-0.5">
                      {item.category}
                    </p>
                  </div>
                </div>

                {/* Quantity controls */}
                <div className="flex items-center justify-center gap-2">
                  <button
                    onClick={() => decreaseQuantity(item.name)}
                    className="w-7 h-7 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors"
                  >
                    <Minus size={12} />
                  </button>
                  <span className="text-sm font-medium w-4 text-center">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => increaseQuantity(item.name)}
                    className="w-7 h-7 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors"
                  >
                    <Plus size={12} />
                  </button>
                </div>

                {/* Price */}
                <p className="text-sm font-semibold text-gray-900 text-center">
                  Rs {(item.price * item.quantity).toLocaleString()}
                </p>

                {/* Remove */}
                <button
                  onClick={() => removeCart(item.name)}
                  className="ml-4 text-gray-300 hover:text-red-500 transition-colors"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
          </div>

          {/* Order summary */}
          <div className="w-[35%] h-fit bg-white border border-gray-200 rounded-xl overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100">
              <p className="font-semibold text-gray-900">Order Summary</p>
            </div>

            <div className="px-6 py-4 flex flex-col gap-3">
              <div className="flex justify-between text-sm text-gray-600">
                <span>Subtotal</span>
                <span>Rs {subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm text-gray-600">
                <span>Shipping</span>
                <span
                  className={shipping === 0 ? "text-green-600 font-medium" : ""}
                >
                  {shipping === 0 ? "Free" : `Rs ${shipping}`}
                </span>
              </div>
              {shipping > 0 && (
                <p className="text-xs text-gray-400">
                  Add Rs {(5000 - subtotal).toLocaleString()} more for free
                  shipping
                </p>
              )}

              <div className="border-t border-gray-100 pt-3 flex justify-between font-semibold text-gray-900">
                <span>Total</span>
                <span>Rs {total.toLocaleString()}</span>
              </div>

              <button className="mt-2 w-full bg-gray-900 text-white py-3 rounded-lg text-sm font-medium hover:bg-gray-700 transition-colors">
                Proceed to Checkout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
