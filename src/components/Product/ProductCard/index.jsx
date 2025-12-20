import React from 'react';
import { Star } from 'lucide-react';

const ProductCard = ({ product }) => {
  return (
    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow cursor-pointer">
      <div className="relative bg-gray-100 aspect-square">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
        />

        {product.sponsored && (
          <div className="absolute bottom-2 left-2 bg-white px-2 py-1 rounded text-xs text-gray-600">
            Fitzdo Sponsored
          </div>
        )}
      </div>

      <div className="p-4">
        <div className="text-sm text-gray-600 mb-1">
          {product.brand}
        </div>

        <h3 className="text-sm font-medium text-gray-900 mb-2 line-clamp-2 h-10">
          {product.name}
        </h3>

        <div className="flex items-center gap-2 mb-2">
          <div className="flex items-center gap-1 text-sm">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={14}
                fill={i < Math.floor(product.rating) ? '#FFA500' : 'none'}
                stroke={i < Math.floor(product.rating) ? '#FFA500' : '#D1D5DB'}
              />
            ))}
            <span className="font-semibold text-gray-900 ml-1">
              {product.rating}
            </span>
          </div>

          <span className="text-xs text-gray-500">
            ({product.reviews.toLocaleString()})
          </span>

          <span className="px-2 py-0.5 bg-blue-500 text-white text-xs rounded">
            -{product.discount}%
          </span>
        </div>

        <div className="text-xs text-gray-600 mb-3">
          {product.delivery}
        </div>

        <div className="flex items-center gap-2">
          <span className="text-lg font-bold text-gray-900">
            ₹{product.price.toLocaleString()}
          </span>
          <span className="text-sm text-gray-400 line-through">
            M.R.P: ₹{product.mrp.toLocaleString()}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
