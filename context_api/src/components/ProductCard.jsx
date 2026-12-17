import React, { useContext } from "react";
import {  MyStore } from "../context/Mycontext";

const ProductCard = ({ product }) => {
  let { setCartItem } = useContext(MyStore);
  const fullStars = Math.round(product.rating.rate);

  return (
    <div className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
      {/* Product Image */}
      <div className="relative flex h-60 items-center justify-center bg-gray-50 p-5">
        <img
          src={product.image}
          alt={product.title}
          className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
        />

        <span className="absolute left-3 top-3 rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold capitalize text-indigo-700">
          {product.category}
        </span>
      </div>

      {/* Product Information */}
      <div className="p-5">
        <h3 className="mb-2 line-clamp-2 min-h-12 text-base font-semibold text-gray-800">
          {product.title}
        </h3>

        <p className="mb-4 line-clamp-2 min-h-10 text-sm leading-5 text-gray-500">
          {product.description}
        </p>

        {/* Rating */}
        <div className="mb-4 flex items-center gap-2">
          <div className="flex text-lg text-yellow-400">
            {[1, 2, 3, 4, 5].map((star) => (
              <span key={star}>{star <= fullStars ? "★" : "☆"}</span>
            ))}
          </div>

          <span className="text-sm font-medium text-gray-700">
            {product.rating.rate}
          </span>

          <span className="text-xs text-gray-400">
            ({product.rating.count} reviews)
          </span>
        </div>

        {/* Price and Cart */}
        <div className="flex items-center justify-between gap-2 border-t border-gray-100 pt-4">
          <div>
            <p className="text-xs text-gray-400">Price</p>

            <h2 className="text-2xl font-bold text-indigo-600">
              ${product.price}
            </h2>
          </div>

          <button
            onClick={() => setCartItem((prev) => [...prev, product])}
            className="rounded-lg bg-indigo-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 active:scale-95"
          >
            + Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
