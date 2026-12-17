import React, { useContext } from "react";
import {  MyStore } from "../context/Mycontext";

const Cart = ({ onRemove }) => {
  let { cartItem } = useContext(MyStore);
  const totalPrice = cartItem.reduce(
    (total, item) => total + item.price * (item.quantity || 1),
    0,
  );

  if (cartItem.length === 0) {
    return (
      <div className="flex h-90 flex-col items-center justify-center rounded-2xl bg-white p-8 shadow-sm">
        <div className="mb-4 text-6xl">🛒</div>

        <h2 className="text-2xl font-bold text-gray-800">Your Cart is Empty</h2>

        <p className="mt-2 text-gray-500">Add some products to your cart!</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl rounded-2xl bg-white p-6 shadow-md">
      <h2 className="mb-6 text-2xl font-bold text-gray-800">
        Shopping Cart ({cartItem.length} items)
      </h2>

      <div className="space-y-5">
        {cartItem.map((item, index) => (
          <div
            key={`${item.id}-${index}`}
            className="flex flex-col gap-4 rounded-xl border border-gray-200 p-4 sm:flex-row sm:items-center sm:justify-between"
          >
            {/* Product Image */}
            <div className="flex items-center gap-4">
              <img
                src={item.image}
                alt={item.title}
                className="h-24 w-24 rounded-lg bg-gray-50 object-contain p-2"
              />

              <div>
                <h3 className="max-w-xs font-semibold text-gray-800">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm capitalize text-gray-500">
                  {item.category}
                </p>

                <p className="mt-1 font-bold text-indigo-600">
                  ${item.price.toFixed(2)}
                </p>
              </div>
            </div>

            {/* Quantity and Remove */}
            <div className="flex items-center justify-between gap-4">
              <span className="rounded-lg bg-gray-100 px-4 py-2 text-sm font-medium">
                Qty: {item.quantity || 1}
              </span>

              <button
                onClick={() => onRemove(item)}
                className="rounded-lg bg-red-50 px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-100"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Cart Total */}
      <div className="mt-8 border-t border-gray-200 pt-6">
        <div className="flex justify-between text-lg font-semibold text-gray-700">
          <span>Total Amount</span>

          <span className="text-2xl font-bold text-indigo-600">
            ${totalPrice.toFixed(2)}
          </span>
        </div>

        <button className="mt-6 w-full rounded-xl bg-indigo-600 py-3 font-semibold text-white transition hover:bg-indigo-700">
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
};

export default Cart;
