import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import ProductCard from '../ProductCard';

const ProductList = ({ products }) => {
  const [sortBy] = useState('Most Recent');

  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            Results for "Fitness & Training"
          </h2>
        </div>

        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-500">
            {products.length} Results
          </span>

          <button
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
            onClick={() => {}}
          >
            {sortBy}
            <ChevronDown size={16} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default ProductList;
