import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import Categories from './components/Categories';
import ImageSlider from './components/ImageSlider';
import FeaturedProducts from './components/FeaturedProducts';
import Footer from './components/Footer';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Category from './pages/Category';
import AllProducts from './pages/AllProducts';
import { GoldPriceProvider } from './context/GoldPriceContext';
import { CartProvider } from './context/CartContext';

function HomePage() {
  return (
    <>
      <Hero />
      <Categories />
      <ImageSlider />
      <FeaturedProducts />
    </>
  );
}

function App() {
  return (
    <GoldPriceProvider>
      <CartProvider>
        <Router>
          <div className="min-h-screen bg-white">
            <Header />
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/products" element={<AllProducts />} />
              <Route path="/product/:id" element={<ProductDetail />} />
              <Route path="/category/:category" element={<Category />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/checkout" element={<Checkout />} />
            </Routes>
            <Footer />
          </div>
        </Router>
      </CartProvider>
    </GoldPriceProvider>
  );
}

export default App;
