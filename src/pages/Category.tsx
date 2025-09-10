import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Filter, Grid, List } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useGoldPrice } from '../context/GoldPriceContext';
import Footer from '../components/Footer';

const Category = () => {
  const { category } = useParams<{ category: string }>();
  const navigate = useNavigate();
  const { dispatch } = useCart();
  const { goldPrice } = useGoldPrice();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState('name');

  // Mock products data - in a real app, this would come from an API
  const allProducts = [
    {
      id: 1,
      name: 'Elegant Diamond Ring',
      image: 'https://images.pexels.com/photos/265906/pexels-photo-265906.jpeg',
      goldWeight: 3.5,
      makingCharges: 2000,
      stonePrice: 8000,
      category: 'rings',
      rating: 4.8,
      reviews: 124
    },
    {
      id: 2,
      name: 'Traditional Gold Necklace',
      image: 'https://images.pexels.com/photos/1927259/pexels-photo-1927259.jpeg',
      goldWeight: 12.0,
      makingCharges: 5000,
      stonePrice: 0,
      category: 'necklaces',
      rating: 4.9,
      reviews: 89
    },
    {
      id: 3,
      name: 'Pearl Drop Earrings',
      image: 'https://images.pexels.com/photos/1721939/pexels-photo-1721939.jpeg',
      goldWeight: 2.8,
      makingCharges: 1500,
      stonePrice: 3000,
      category: 'earrings',
      rating: 4.7,
      reviews: 156
    },
    {
      id: 4,
      name: 'Designer Gold Bracelet',
      image: 'https://images.pexels.com/photos/1927257/pexels-photo-1927257.jpeg',
      goldWeight: 8.5,
      makingCharges: 3500,
      stonePrice: 0,
      category: 'bracelets',
      rating: 4.6,
      reviews: 67
    },
    {
      id: 5,
      name: 'Vintage Style Ring',
      image: 'https://images.pexels.com/photos/265906/pexels-photo-265906.jpeg',
      goldWeight: 4.2,
      makingCharges: 2500,
      stonePrice: 12000,
      category: 'rings',
      rating: 4.9,
      reviews: 203
    },
    {
      id: 6,
      name: 'Delicate Chain Necklace',
      image: 'https://images.pexels.com/photos/1927259/pexels-photo-1927259.jpeg',
      goldWeight: 6.3,
      makingCharges: 2800,
      stonePrice: 0,
      category: 'necklaces',
      rating: 4.8,
      reviews: 142
    },
    {
      id: 7,
      name: 'Gold Hoop Earrings',
      image: 'https://images.pexels.com/photos/1721939/pexels-photo-1721939.jpeg',
      goldWeight: 3.2,
      makingCharges: 1800,
      stonePrice: 0,
      category: 'earrings',
      rating: 4.5,
      reviews: 98
    },
    {
      id: 8,
      name: 'Antique Gold Bracelet',
      image: 'https://images.pexels.com/photos/1927257/pexels-photo-1927257.jpeg',
      goldWeight: 10.5,
      makingCharges: 4200,
      stonePrice: 0,
      category: 'bracelets',
      rating: 4.7,
      reviews: 76
    },
    {
      id: 9,
      name: 'Emerald Cut Ring',
      image: 'https://images.pexels.com/photos/265906/pexels-photo-265906.jpeg',
      goldWeight: 4.8,
      makingCharges: 3200,
      stonePrice: 15000,
      category: 'rings',
      rating: 4.9,
      reviews: 167
    },
    {
      id: 10,
      name: 'Layered Gold Necklace',
      image: 'https://images.pexels.com/photos/1927259/pexels-photo-1927259.jpeg',
      goldWeight: 15.2,
      makingCharges: 6200,
      stonePrice: 0,
      category: 'necklaces',
      rating: 4.8,
      reviews: 134
    },
    {
      id: 11,
      name: 'Diamond Stud Earrings',
      image: 'https://images.pexels.com/photos/1721939/pexels-photo-1721939.jpeg',
      goldWeight: 1.8,
      makingCharges: 1200,
      stonePrice: 25000,
      category: 'earrings',
      rating: 4.9,
      reviews: 289
    },
    {
      id: 12,
      name: 'Tennis Bracelet',
      image: 'https://images.pexels.com/photos/1927257/pexels-photo-1927257.jpeg',
      goldWeight: 18.5,
      makingCharges: 8500,
      stonePrice: 45000,
      category: 'bracelets',
      rating: 4.9,
      reviews: 95
    }
  ];

  const categoryNames: { [key: string]: string } = {
    rings: 'Rings',
    necklaces: 'Necklaces',
    earrings: 'Earrings',
    bracelets: 'Bracelets'
  };

  const filteredProducts = category
    ? allProducts.filter(product => product.category === category.toLowerCase())
    : allProducts;

  const calculatePrice = (product: typeof allProducts[0]) => {
    const currentGoldPrice = goldPrice?.price || 5800;
    const goldCost = product.goldWeight * currentGoldPrice;
    return goldCost + product.makingCharges + product.stonePrice;
  };

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return calculatePrice(a) - calculatePrice(b);
      case 'price-high':
        return calculatePrice(b) - calculatePrice(a);
      case 'rating':
        return b.rating - a.rating;
      case 'name':
      default:
        return a.name.localeCompare(b.name);
    }
  });

  const handleAddToCart = (product: typeof allProducts[0]) => {
    dispatch({
      type: 'ADD_TO_CART',
      payload: {
        id: product.id,
        name: product.name,
        image: product.image,
        price: calculatePrice(product),
        goldWeight: product.goldWeight,
        category: product.category,
        rating: product.rating,
        reviews: product.reviews
      }
    });
  };

  const ProductCard = ({ product }: { product: typeof allProducts[0] }) => {
    const price = calculatePrice(product);

    if (viewMode === 'list') {
      return (
        <div className="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-center space-x-6">
            <div className="w-24 h-24 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{product.name}</h3>
              <div className="flex items-center space-x-4 text-sm text-gray-600 mb-3">
                <span>Gold Weight: {product.goldWeight}g</span>
                <span>•</span>
                <div className="flex items-center">
                  <span className="mr-1">★</span>
                  {product.rating} ({product.reviews})
                </div>
              </div>
              <div className="text-2xl font-bold text-gray-900 mb-4">
                ₹{price.toLocaleString('en-IN')}
              </div>
            </div>
            <div className="flex flex-col space-y-3">
              <button
                onClick={() => navigate(`/product/${product.id}`)}
                className="px-6 py-2 border border-gray-300 rounded-full hover:border-yellow-500 transition-colors"
              >
                View Details
              </button>
              <button
                onClick={() => handleAddToCart(product)}
                className="px-6 py-2 bg-gradient-to-r from-yellow-500 to-yellow-600 text-white rounded-full hover:from-yellow-600 hover:to-yellow-700 transition-all"
              >
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group">
        <div className="relative">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute top-4 left-4 bg-yellow-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
            {categoryNames[product.category] || product.category}
          </div>
        </div>

        <div className="p-6">
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-gray-900 group-hover:text-yellow-600 transition-colors">
              {product.name}
            </h3>

            <div className="flex items-center space-x-2">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <span
                    key={i}
                    className={`text-sm ${i < Math.floor(product.rating) ? 'text-yellow-400' : 'text-gray-300'}`}
                  >
                    ★
                  </span>
                ))}
              </div>
              <span className="text-sm text-gray-600">
                {product.rating} ({product.reviews})
              </span>
            </div>

            <div className="text-sm text-gray-600">
              Gold Weight: <span className="font-medium">{product.goldWeight}g</span>
            </div>

            <div className="space-y-2">
              <div className="text-2xl font-bold text-gray-900">
                ₹{price.toLocaleString('en-IN')}
              </div>
              <div className="text-sm text-gray-500">
                *Price includes live gold rates
              </div>
            </div>

            <div className="flex space-x-3">
              <button
                onClick={() => navigate(`/product/${product.id}`)}
                className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-full font-semibold hover:border-yellow-500 hover:text-yellow-600 transition-colors"
              >
                View Details
              </button>
              <button
                onClick={() => handleAddToCart(product)}
                className="flex-1 bg-gradient-to-r from-yellow-500 to-yellow-600 text-white py-3 rounded-full font-semibold hover:from-yellow-600 hover:to-yellow-700 transition-all transform hover:scale-105"
              >
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center">
            <button
              onClick={() => navigate('/')}
              className="flex items-center text-gray-600 hover:text-yellow-600 transition-colors mr-4"
            >
              <ArrowLeft className="h-5 w-5 mr-2" />
              Back to Home
            </button>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                {category ? categoryNames[category] || category : 'All Products'}
              </h1>
              <p className="text-gray-600 mt-1">
                {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'} found
              </p>
            </div>
          </div>
        </div>

        {/* Filters and Sort */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 bg-gray-50 rounded-2xl p-6">
          <div className="flex items-center space-x-4 mb-4 sm:mb-0">
            <Filter className="h-5 w-5 text-gray-600" />
            <span className="text-gray-700 font-medium">Sort by:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500"
            >
              <option value="name">Name</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Rating</option>
            </select>
          </div>

          <div className="flex items-center space-x-2">
            <span className="text-gray-700 font-medium mr-2">View:</span>
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-lg ${viewMode === 'grid' ? 'bg-yellow-500 text-white' : 'bg-gray-200 text-gray-600'}`}
            >
              <Grid className="h-5 w-5" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-lg ${viewMode === 'list' ? 'bg-yellow-500 text-white' : 'bg-gray-200 text-gray-600'}`}
            >
              <List className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Products Grid/List */}
        {sortedProducts.length === 0 ? (
          <div className="text-center py-20">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">No products found</h2>
            <p className="text-gray-600 mb-8">
              We couldn't find any products in this category.
            </p>
            <button
              onClick={() => navigate('/')}
              className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-white px-8 py-4 rounded-full font-semibold hover:from-yellow-600 hover:to-yellow-700 transition-all transform hover:scale-105"
            >
              Browse All Products
            </button>
          </div>
        ) : (
          <div className={
            viewMode === 'grid'
              ? "grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
              : "space-y-6"
          }>
            {sortedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default Category;
