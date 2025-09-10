import React from "react";
import { Link } from "react-router-dom";

function ProductCard({ product }) {
  return (
    <Link to={`/product/${product.id}`}>
      <div className="bg-white shadow-lg rounded-2xl overflow-hidden hover:scale-105 transition-transform duration-300 cursor-pointer">
        {/* Image */}
        <div className="w-full h-56 bg-gray-100 flex items-center justify-center">
          <img
            src={product.image}
            alt={product.title}
            className="object-contain h-full"
          />
        </div>

        {/* Content */}
        <div className="p-4">
          <h2 className="text-lg font-semibold text-gray-800 truncate">
            {product.title}
          </h2>
          <p className="text-sm text-gray-500 mb-2">{product.category}</p>
          <p className="text-xl font-bold text-blue-600">${product.price}</p>
        </div>

        {/* Button */}
        <div className="px-4 pb-4">
          <button className="w-full bg-blue-600 text-white py-2 rounded-xl hover:bg-blue-700 transition">
            View Details
          </button>
        </div>
      </div>
    </Link>
  );
}

export default ProductCard;
