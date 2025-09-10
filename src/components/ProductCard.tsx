import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, Star, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';

interface Product {
  id: number;
  name: string;
  image: string;
  price: number;
  goldWeight: number;
  category: string;
  rating: number;
  reviews: number;
}

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const navigate = useNavigate();
  const { dispatch } = useCart();

  const handleAddToCart = () => {
    dispatch({
      type: 'ADD_TO_CART',
      payload: product
    });
  };

  const handleViewDetails = () => {
    navigate(`/product/${product.id}`);
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group">
      <div className="relative">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
        />
        
        {/* Wishlist Button */}
        <button className="absolute top-4 right-4 w-10 h-10 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-colors">
          <Heart className="h-5 w-5 text-gray-600 hover:text-red-500" />
        </button>

        {/* Category Badge */}
        <div className="absolute top-4 left-4 bg-yellow-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
          {product.category}
        </div>
      </div>

      <div className="p-6">
        <div className="space-y-4">
          {/* Product Name */}
          <h3
            className="text-xl font-semibold text-gray-900 group-hover:text-yellow-600 transition-colors cursor-pointer"
            onClick={handleViewDetails}
          >
            {product.name}
          </h3>

          {/* Rating */}
          <div className="flex items-center space-x-2">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-4 w-4 ${
                    i < Math.floor(product.rating)
                      ? 'text-yellow-400 fill-current'
                      : 'text-gray-300'
                  }`}
                />
              ))}
            </div>
            <span className="text-sm text-gray-600">
              {product.rating} ({product.reviews})
            </span>
          </div>

          {/* Gold Weight */}
          <div className="text-sm text-gray-600">
            Gold Weight: <span className="font-medium">{product.goldWeight}g</span>
          </div>

          {/* Price */}
          <div className="space-y-2">
            <div className="text-2xl font-bold text-gray-900">
              ₹{product.price.toLocaleString('en-IN')}
            </div>
            <div className="text-sm text-gray-500">
              *Price includes live gold rates
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-3">
            <button
              onClick={handleAddToCart}
              className="flex-1 bg-gradient-to-r from-yellow-500 to-yellow-600 text-white py-3 rounded-full font-semibold hover:from-yellow-600 hover:to-yellow-700 transition-all transform hover:scale-105 flex items-center justify-center"
            >
              <ShoppingBag className="h-5 w-5 mr-2" />
              Add to Cart
            </button>
            <button
              onClick={handleViewDetails}
              className="px-4 py-3 border-2 border-gray-300 rounded-full hover:border-yellow-500 transition-colors"
            >
              View Details
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
