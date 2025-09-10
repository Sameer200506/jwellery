import React, { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Heart, ShoppingBag, User, Menu, X } from 'lucide-react';
import { useGoldPrice } from '../context/GoldPriceContext';
import { useCart } from '../context/CartContext';

const Header = React.memo(() => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { goldPrice } = useGoldPrice();
  const { state } = useCart();

  const handleCartClick = useCallback(() => {
    navigate('/cart');
  }, [navigate]);

  const handleLogoClick = useCallback(() => {
    navigate('/');
  }, [navigate]);

  const handleCategoryClick = useCallback((category: string) => {
    navigate(`/category/${category}`);
  }, [navigate]);

  const handleMobileMenuClick = useCallback((category: string) => {
    navigate(`/category/${category}`);
    setIsMenuOpen(false);
  }, [navigate]);

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      {/* Gold Price Banner */}
      <div className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-white py-2">
        <div className="container mx-auto px-4 text-center">
          <span className="text-sm font-medium">
            Live Gold Rate: ₹{goldPrice?.price.toLocaleString('en-IN') || '5,800'}/gram
            <span className="ml-2 text-xs opacity-90">
              Updated: {goldPrice?.lastUpdated ? new Date(goldPrice.lastUpdated).toLocaleTimeString() : 'Now'}
            </span>
          </span>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center cursor-pointer" onClick={handleLogoClick}>
            <h1 className="text-2xl font-bold text-gray-900">
              Rymis<span className="text-yellow-600">Jewels</span>
            </h1>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <button onClick={() => handleCategoryClick('rings')} className="text-gray-700 hover:text-yellow-600 transition-colors">Rings</button>
            <button onClick={() => handleCategoryClick('necklaces')} className="text-gray-700 hover:text-yellow-600 transition-colors">Necklaces</button>
            <button onClick={() => handleCategoryClick('earrings')} className="text-gray-700 hover:text-yellow-600 transition-colors">Earrings</button>
            <button onClick={() => handleCategoryClick('bracelets')} className="text-gray-700 hover:text-yellow-600 transition-colors">Bracelets</button>
            <button onClick={handleLogoClick} className="text-gray-700 hover:text-yellow-600 transition-colors">Collections</button>
          </nav>

          {/* Search Bar */}
          <div className="hidden md:flex items-center flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <input
                type="text"
                placeholder="Search jewelry..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Action Icons */}
          <div className="flex items-center space-x-4">
            <button className="p-2 text-gray-700 hover:text-yellow-600 transition-colors">
              <Heart className="h-5 w-5" />
            </button>
            <button className="p-2 text-gray-700 hover:text-yellow-600 transition-colors">
              <User className="h-5 w-5" />
            </button>
            <button onClick={handleCartClick} className="p-2 text-gray-700 hover:text-yellow-600 transition-colors relative">
              <ShoppingBag className="h-5 w-5" />
              <span className="absolute -top-1 -right-1 bg-yellow-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                {state.itemCount}
              </span>
            </button>
            
            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 text-gray-700"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <div className="flex flex-col space-y-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <input
                  type="text"
                  placeholder="Search jewelry..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-yellow-500"
                />
              </div>
              <nav className="flex flex-col space-y-2">
                <button onClick={() => handleMobileMenuClick('rings')} className="text-gray-700 hover:text-yellow-600 py-2 text-left">Rings</button>
                <button onClick={() => handleMobileMenuClick('necklaces')} className="text-gray-700 hover:text-yellow-600 py-2 text-left">Necklaces</button>
                <button onClick={() => handleMobileMenuClick('earrings')} className="text-gray-700 hover:text-yellow-600 py-2 text-left">Earrings</button>
                <button onClick={() => handleMobileMenuClick('bracelets')} className="text-gray-700 hover:text-yellow-600 py-2 text-left">Bracelets</button>
                <button onClick={() => { navigate('/'); setIsMenuOpen(false); }} className="text-gray-700 hover:text-yellow-600 py-2 text-left">Collections</button>
              </nav>
            </div>
          </div>
        )}
      </div>
    </header>
  );
});

Header.displayName = 'Header';

export default Header;
