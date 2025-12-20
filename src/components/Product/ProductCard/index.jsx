import { Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ProductCard = ({ product }) => {
  const navigate = useNavigate()
  return (
    <div onClick={() => navigate(`/products/${product?._id}`)} className="bg-white rounded-xl overflow-hidden hover:shadow-md transition-shadow cursor-pointer">
      <div className="relative bg-gray-100 aspect-square">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-contain p-4"
        />

        {product.sponsored && (
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 bg-white px-2 py-0.5 rounded text-xs text-gray-600 shadow">
            Fitzdo Sponsored
          </div>
        )}
      </div>

      <div className="p-4">
        <div className="text-xs text-gray-500 mb-1">{product.brand}</div>

        <h3 className="text-sm font-semibold text-gray-900 mb-2 line-clamp-2 min-h-[40px]">
          {product.name}
        </h3>

        <div className="flex items-center gap-2 mb-1">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              size={16}
              fill={i < Math.floor(product.rating) ? "#FFA500" : "none"}
              stroke="#FFA500"
            />
          ))}
          <span className="text-sm text-gray-600">
            {product.rating} ({product.reviews})
          </span>
          <span className="px-2 py-0.5 bg-blue-500 text-white text-xs rounded-full">
            -{product.discount}%
          </span>
        </div>

        <div className="text-xs text-gray-500 mb-2">{product?.freeDelivery && "Free "} {product.delivery?.deliveryBy}</div>

        <div className="flex items-center gap-2">
          <span className="text-base font-bold text-gray-900">
            ₹{product.price.toLocaleString()}
          </span>
          <span className="text-xs text-gray-400 line-through">
            M.R.P: ₹{product.mrp.toLocaleString()}
          </span>
        </div>
      </div>
    </div>

  );
};

export default ProductCard;
