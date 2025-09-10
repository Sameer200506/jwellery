import React from 'react';
import { useNavigate } from 'react-router-dom';
import ProductCard from './ProductCard';
import { useGoldPrice } from '../context/GoldPriceContext';

const FeaturedProducts = () => {
  const navigate = useNavigate();
  const { goldPrice } = useGoldPrice();
  
  const products = [
    {
      id: 1,
      name: 'Elegant Diamond Ring',
      image: 'https://images.pexels.com/photos/265906/pexels-photo-265906.jpeg',
      goldWeight: 3.5,
      makingCharges: 2000,
      stonePrice: 8000,
      category: 'Rings',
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
      category: 'Necklaces',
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
      category: 'Earrings',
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
      category: 'Bracelets',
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
      category: 'Rings',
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
      category: 'Necklaces',
      rating: 4.8,
      reviews: 142
    }
  ];

  const calculatePrice = (product: typeof products[0]) => {
    const currentGoldPrice = goldPrice?.price || 5800;
    const goldCost = product.goldWeight * currentGoldPrice;
    return goldCost + product.makingCharges + product.stonePrice;
  };

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Featured Products</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover our most popular jewelry pieces with live gold pricing. All prices update automatically based on current market rates.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={{
                ...product,
                price: calculatePrice(product)
              }}
            />
          ))}
        </div>

        <div className="text-center mt-16">
          <button
            onClick={() => navigate('/products')}
            className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-white px-8 py-4 rounded-full font-semibold hover:from-yellow-600 hover:to-yellow-700 transition-all transform hover:scale-105"
          >
            View All Products
          </button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
