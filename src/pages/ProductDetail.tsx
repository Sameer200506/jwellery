import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Heart, Star, ShoppingBag, ArrowLeft, Plus, Minus } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useGoldPrice } from '../context/GoldPriceContext';
import Footer from '../components/Footer';

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { dispatch } = useCart();
  const { goldPrice } = useGoldPrice();
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);

  // Mock product data - in a real app, this would come from an API
  const products = [
    {
      id: 1,
      name: 'Elegant Diamond Ring',
      images: [
        'https://images.pexels.com/photos/265906/pexels-photo-265906.jpeg',
        'https://images.pexels.com/photos/265906/pexels-photo-265906.jpeg',
        'https://images.pexels.com/photos/265906/pexels-photo-265906.jpeg'
      ],
      goldWeight: 3.5,
      makingCharges: 2000,
      stonePrice: 8000,
      category: 'Rings',
      rating: 4.8,
      reviews: 124,
      description: 'This exquisite diamond ring features a brilliant cut center stone set in 18k yellow gold. The intricate design showcases our master craftsmanship and attention to detail.',
      specifications: {
        'Gold Purity': '18K Yellow Gold',
        'Stone Type': 'Diamond',
        'Stone Weight': '0.5 ct',
        'Gold Weight': '3.5 grams',
        'Making Charges': '₹2,000',
        'Stone Price': '₹8,000'
      }
    },
    {
      id: 2,
      name: 'Traditional Gold Necklace',
      images: [
        'https://images.pexels.com/photos/1927259/pexels-photo-1927259.jpeg',
        'https://images.pexels.com/photos/1927259/pexels-photo-1927259.jpeg',
        'https://images.pexels.com/photos/1927259/pexels-photo-1927259.jpeg'
      ],
      goldWeight: 12.0,
      makingCharges: 5000,
      stonePrice: 0,
      category: 'Necklaces',
      rating: 4.9,
      reviews: 89,
      description: 'A timeless traditional gold necklace that combines classic design with modern elegance. Perfect for special occasions and everyday wear.',
      specifications: {
        'Gold Purity': '22K Yellow Gold',
        'Design': 'Traditional',
        'Gold Weight': '12.0 grams',
        'Making Charges': '₹5,000',
        'Length': '18 inches',
        'Closure': 'Lobster clasp'
      }
    },
    {
      id: 3,
      name: 'Pearl Drop Earrings',
      images: [
        'https://images.pexels.com/photos/1721939/pexels-photo-1721939.jpeg',
        'https://images.pexels.com/photos/1721939/pexels-photo-1721939.jpeg',
        'https://images.pexels.com/photos/1721939/pexels-photo-1721939.jpeg'
      ],
      goldWeight: 2.8,
      makingCharges: 1500,
      stonePrice: 3000,
      category: 'Earrings',
      rating: 4.7,
      reviews: 156,
      description: 'Delicate pearl drop earrings featuring freshwater pearls set in 18k gold. A perfect blend of sophistication and elegance.',
      specifications: {
        'Gold Purity': '18K Yellow Gold',
        'Stone Type': 'Freshwater Pearl',
        'Gold Weight': '2.8 grams',
        'Making Charges': '₹1,500',
        'Stone Price': '₹3,000',
        'Style': 'Drop'
      }
    },
    {
      id: 4,
      name: 'Designer Gold Bracelet',
      images: [
        'https://images.pexels.com/photos/1927257/pexels-photo-1927257.jpeg',
        'https://images.pexels.com/photos/1927257/pexels-photo-1927257.jpeg',
        'https://images.pexels.com/photos/1927257/pexels-photo-1927257.jpeg'
      ],
      goldWeight: 8.5,
      makingCharges: 3500,
      stonePrice: 0,
      category: 'bracelets',
      rating: 4.6,
      reviews: 67,
      description: 'Contemporary designer bracelet featuring intricate patterns and modern aesthetics. A statement piece for the modern woman.',
      specifications: {
        'Gold Purity': '18K Yellow Gold',
        'Design': 'Contemporary',
        'Gold Weight': '8.5 grams',
        'Making Charges': '₹3,500',
        'Width': '6mm',
        'Closure': 'Box clasp'
      }
    },
    {
      id: 5,
      name: 'Vintage Style Ring',
      images: [
        'https://images.pexels.com/photos/265906/pexels-photo-265906.jpeg',
        'https://images.pexels.com/photos/265906/pexels-photo-265906.jpeg',
        'https://images.pexels.com/photos/265906/pexels-photo-265906.jpeg'
      ],
      goldWeight: 4.2,
      makingCharges: 2500,
      stonePrice: 12000,
      category: 'rings',
      rating: 4.9,
      reviews: 203,
      description: 'A beautifully crafted vintage-style ring with intricate detailing and a classic design that never goes out of fashion.',
      specifications: {
        'Gold Purity': '18K Yellow Gold',
        'Design': 'Vintage',
        'Gold Weight': '4.2 grams',
        'Making Charges': '₹2,500',
        'Stone Price': '₹12,000',
        'Stone Type': 'Diamond'
      }
    },
    {
      id: 6,
      name: 'Delicate Chain Necklace',
      images: [
        'https://images.pexels.com/photos/1927259/pexels-photo-1927259.jpeg',
        'https://images.pexels.com/photos/1927259/pexels-photo-1927259.jpeg',
        'https://images.pexels.com/photos/1927259/pexels-photo-1927259.jpeg'
      ],
      goldWeight: 6.3,
      makingCharges: 2800,
      stonePrice: 0,
      category: 'necklaces',
      rating: 4.8,
      reviews: 142,
      description: 'Elegant and delicate gold chain necklace perfect for everyday wear or special occasions.',
      specifications: {
        'Gold Purity': '22K Yellow Gold',
        'Design': 'Delicate Chain',
        'Gold Weight': '6.3 grams',
        'Making Charges': '₹2,800',
        'Length': '16 inches',
        'Closure': 'Lobster clasp'
      }
    },
    {
      id: 7,
      name: 'Gold Hoop Earrings',
      images: [
        'https://images.pexels.com/photos/1721939/pexels-photo-1721939.jpeg',
        'https://images.pexels.com/photos/1721939/pexels-photo-1721939.jpeg',
        'https://images.pexels.com/photos/1721939/pexels-photo-1721939.jpeg'
      ],
      goldWeight: 3.2,
      makingCharges: 1800,
      stonePrice: 0,
      category: 'earrings',
      rating: 4.5,
      reviews: 98,
      description: 'Classic gold hoop earrings that add a touch of elegance to any outfit.',
      specifications: {
        'Gold Purity': '18K Yellow Gold',
        'Design': 'Hoop',
        'Gold Weight': '3.2 grams',
        'Making Charges': '₹1,800',
        'Diameter': '25mm',
        'Style': 'Classic'
      }
    },
    {
      id: 8,
      name: 'Antique Gold Bracelet',
      images: [
        'https://images.pexels.com/photos/1927257/pexels-photo-1927257.jpeg',
        'https://images.pexels.com/photos/1927257/pexels-photo-1927257.jpeg',
        'https://images.pexels.com/photos/1927257/pexels-photo-1927257.jpeg'
      ],
      goldWeight: 10.5,
      makingCharges: 4200,
      stonePrice: 0,
      category: 'bracelets',
      rating: 4.7,
      reviews: 76,
      description: 'Beautiful antique-style gold bracelet with intricate craftsmanship and timeless appeal.',
      specifications: {
        'Gold Purity': '22K Yellow Gold',
        'Design': 'Antique',
        'Gold Weight': '10.5 grams',
        'Making Charges': '₹4,200',
        'Width': '8mm',
        'Closure': 'Toggle clasp'
      }
    },
    {
      id: 9,
      name: 'Emerald Cut Ring',
      images: [
        'https://images.pexels.com/photos/265906/pexels-photo-265906.jpeg',
        'https://images.pexels.com/photos/265906/pexels-photo-265906.jpeg',
        'https://images.pexels.com/photos/265906/pexels-photo-265906.jpeg'
      ],
      goldWeight: 4.8,
      makingCharges: 3200,
      stonePrice: 15000,
      category: 'rings',
      rating: 4.9,
      reviews: 167,
      description: 'Stunning emerald cut ring featuring a brilliant center stone in a sophisticated gold setting.',
      specifications: {
        'Gold Purity': '18K Yellow Gold',
        'Design': 'Emerald Cut',
        'Gold Weight': '4.8 grams',
        'Making Charges': '₹3,200',
        'Stone Price': '₹15,000',
        'Stone Type': 'Diamond'
      }
    },
    {
      id: 10,
      name: 'Layered Gold Necklace',
      images: [
        'https://images.pexels.com/photos/1927259/pexels-photo-1927259.jpeg',
        'https://images.pexels.com/photos/1927259/pexels-photo-1927259.jpeg',
        'https://images.pexels.com/photos/1927259/pexels-photo-1927259.jpeg'
      ],
      goldWeight: 15.2,
      makingCharges: 6200,
      stonePrice: 0,
      category: 'necklaces',
      rating: 4.8,
      reviews: 134,
      description: 'Multi-layered gold necklace with cascading chains for a modern, sophisticated look.',
      specifications: {
        'Gold Purity': '18K Yellow Gold',
        'Design': 'Layered',
        'Gold Weight': '15.2 grams',
        'Making Charges': '₹6,200',
        'Length': '18 inches',
        'Style': 'Multi-layer'
      }
    },
    {
      id: 11,
      name: 'Diamond Stud Earrings',
      images: [
        'https://images.pexels.com/photos/1721939/pexels-photo-1721939.jpeg',
        'https://images.pexels.com/photos/1721939/pexels-photo-1721939.jpeg',
        'https://images.pexels.com/photos/1721939/pexels-photo-1721939.jpeg'
      ],
      goldWeight: 1.8,
      makingCharges: 1200,
      stonePrice: 25000,
      category: 'earrings',
      rating: 4.9,
      reviews: 289,
      description: 'Elegant diamond stud earrings featuring brilliant cut stones in a minimalist gold setting.',
      specifications: {
        'Gold Purity': '18K Yellow Gold',
        'Design': 'Stud',
        'Gold Weight': '1.8 grams',
        'Making Charges': '₹1,200',
        'Stone Price': '₹25,000',
        'Stone Type': 'Diamond'
      }
    },
    {
      id: 12,
      name: 'Tennis Bracelet',
      images: [
        'https://images.pexels.com/photos/1927257/pexels-photo-1927257.jpeg',
        'https://images.pexels.com/photos/1927257/pexels-photo-1927257.jpeg',
        'https://images.pexels.com/photos/1927257/pexels-photo-1927257.jpeg'
      ],
      goldWeight: 18.5,
      makingCharges: 8500,
      stonePrice: 45000,
      category: 'bracelets',
      rating: 4.9,
      reviews: 95,
      description: 'Luxurious tennis bracelet featuring a continuous line of sparkling stones in gold.',
      specifications: {
        'Gold Purity': '18K Yellow Gold',
        'Design': 'Tennis',
        'Gold Weight': '18.5 grams',
        'Making Charges': '₹8,500',
        'Stone Price': '₹45,000',
        'Stone Type': 'Diamond'
      }
    }
  ];

  const product = products.find(p => p.id === parseInt(id || '0'));

  if (!product) {
    return (
      <div className="min-h-screen bg-white">
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Product Not Found</h1>
          <button
            onClick={() => navigate('/')}
            className="bg-yellow-500 text-white px-6 py-3 rounded-full font-semibold hover:bg-yellow-600 transition-colors"
          >
            Back to Home
          </button>
        </div>
        <Footer />
      </div>
    );
  }

  const calculatePrice = () => {
    const currentGoldPrice = goldPrice?.price || 5800;
    const goldCost = product.goldWeight * currentGoldPrice;
    return goldCost + product.makingCharges + product.stonePrice;
  };

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      dispatch({
        type: 'ADD_TO_CART',
        payload: {
          id: product.id,
          name: product.name,
          image: product.images[0],
          price: calculatePrice(),
          goldWeight: product.goldWeight,
          category: product.category,
          rating: product.rating,
          reviews: product.reviews
        }
      });
    }
  };

  const totalPrice = calculatePrice() * quantity;

  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center text-gray-600 hover:text-yellow-600 transition-colors mb-8"
        >
          <ArrowLeft className="h-5 w-5 mr-2" />
          Back
        </button>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <div className="space-y-4">
            <div className="aspect-square rounded-2xl overflow-hidden bg-gray-100">
              <img
                src={product.images[selectedImage]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex space-x-4">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`w-20 h-20 rounded-lg overflow-hidden border-2 ${
                    selectedImage === index ? 'border-yellow-500' : 'border-gray-200'
                  }`}
                >
                  <img
                    src={image}
                    alt={`${product.name} ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Details */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.name}</h1>
              <div className="flex items-center space-x-4 mb-4">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-5 w-5 ${
                        i < Math.floor(product.rating)
                          ? 'text-yellow-400 fill-current'
                          : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-gray-600">
                  {product.rating} ({product.reviews} reviews)
                </span>
              </div>
              <span className="inline-block bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-medium">
                {product.category}
              </span>
            </div>

            <div className="space-y-4">
              <div className="text-3xl font-bold text-gray-900">
                ₹{totalPrice.toLocaleString('en-IN')}
              </div>
              <div className="text-sm text-gray-600">
                *Price includes live gold rates • Base price: ₹{calculatePrice().toLocaleString('en-IN')}
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">Quantity</h3>
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:border-yellow-500 transition-colors"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="text-xl font-semibold w-12 text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:border-yellow-500 transition-colors"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="space-y-4">
              <button
                onClick={handleAddToCart}
                className="w-full bg-gradient-to-r from-yellow-500 to-yellow-600 text-white py-4 rounded-full font-semibold hover:from-yellow-600 hover:to-yellow-700 transition-all transform hover:scale-105 flex items-center justify-center"
              >
                <ShoppingBag className="h-5 w-5 mr-2" />
                Add to Cart - ₹{totalPrice.toLocaleString('en-IN')}
              </button>
              <button className="w-full border-2 border-gray-300 text-gray-700 py-4 rounded-full font-semibold hover:border-yellow-500 hover:text-yellow-600 transition-colors flex items-center justify-center">
                <Heart className="h-5 w-5 mr-2" />
                Add to Wishlist
              </button>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">Description</h3>
              <p className="text-gray-600 leading-relaxed">{product.description}</p>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">Specifications</h3>
              <div className="grid grid-cols-2 gap-4">
                {Object.entries(product.specifications).map(([key, value]) => (
                  <div key={key} className="bg-gray-50 p-3 rounded-lg">
                    <div className="text-sm text-gray-600">{key}</div>
                    <div className="font-medium text-gray-900">{value}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default ProductDetail;
