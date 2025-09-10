import React from 'react';
import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-white">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">
          {/* Company Info */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold">
              Rymis<span className="text-yellow-400">Jewels</span>
            </h3>
            <p className="text-gray-300 leading-relaxed">
              India's most trusted jewelry brand, crafting exquisite gold jewelry with live pricing transparency for over 15 years.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center hover:bg-yellow-500 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center hover:bg-yellow-500 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center hover:bg-yellow-500 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center hover:bg-yellow-500 transition-colors">
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h4 className="text-lg font-semibold">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-300 hover:text-yellow-400 transition-colors">About Us</a></li>
              <li><a href="#" className="text-gray-300 hover:text-yellow-400 transition-colors">Our Story</a></li>
              <li><a href="#" className="text-gray-300 hover:text-yellow-400 transition-colors">Careers</a></li>
              <li><a href="#" className="text-gray-300 hover:text-yellow-400 transition-colors">Press</a></li>
              <li><a href="#" className="text-gray-300 hover:text-yellow-400 transition-colors">Blog</a></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div className="space-y-6">
            <h4 className="text-lg font-semibold">Customer Service</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-300 hover:text-yellow-400 transition-colors">Contact Us</a></li>
              <li><a href="#" className="text-gray-300 hover:text-yellow-400 transition-colors">Size Guide</a></li>
              <li><a href="#" className="text-gray-300 hover:text-yellow-400 transition-colors">Shipping Info</a></li>
              <li><a href="#" className="text-gray-300 hover:text-yellow-400 transition-colors">Returns</a></li>
              <li><a href="#" className="text-gray-300 hover:text-yellow-400 transition-colors">FAQ</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <h4 className="text-lg font-semibold">Get in Touch</h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-yellow-400 mt-1 flex-shrink-0" />
                <p className="text-gray-300">
                  123 Jewelry Street,<br />
                  Mumbai, Maharashtra 400001
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-yellow-400" />
                <p className="text-gray-300">+91 98765 43210</p>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-yellow-400" />
                <p className="text-gray-300">hello@rymisjewels.com</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Newsletter */}
      <div className="bg-slate-800 py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <div>
              <h4 className="text-lg font-semibold mb-2">Stay Updated</h4>
              <p className="text-gray-300">Get the latest jewelry trends and live gold price alerts</p>
            </div>
            <div className="flex w-full md:w-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="px-4 py-3 bg-gray-700 text-white rounded-l-full focus:outline-none focus:ring-2 focus:ring-yellow-500 flex-1 md:w-64"
              />
              <button className="bg-gradient-to-r from-yellow-500 to-yellow-600 px-6 py-3 rounded-r-full font-semibold hover:from-yellow-600 hover:to-yellow-700 transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="bg-slate-950 py-6">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm">
              © 2024 Rymis Jewels. All rights reserved. | Privacy Policy | Terms of Service
            </p>
            <div className="flex items-center space-x-4 text-sm text-gray-400">
              <span>Secure payments powered by</span>
              <div className="flex space-x-2">
                <span className="bg-gray-700 px-2 py-1 rounded text-xs">Visa</span>
                <span className="bg-gray-700 px-2 py-1 rounded text-xs">MasterCard</span>
                <span className="bg-gray-700 px-2 py-1 rounded text-xs">UPI</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
