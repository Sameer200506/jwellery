import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const Categories = () => {
  const navigate = useNavigate();

  const categories = [
    {
      id: 'rings',
      name: 'Rings',
      image: 'https://images.pexels.com/photos/265906/pexels-photo-265906.jpeg',
      count: '150+ Designs'
    },
    {
      id: 'necklaces',
      name: 'Necklaces',
      image: 'https://images.pexels.com/photos/1927259/pexels-photo-1927259.jpeg',
      count: '200+ Designs'
    },
    {
      id: 'earrings',
      name: 'Earrings',
      image: 'https://images.pexels.com/photos/1721939/pexels-photo-1721939.jpeg',
      count: '120+ Designs'
    },
    {
      id: 'bracelets',
      name: 'Bracelets',
      image: 'https://images.pexels.com/photos/1927257/pexels-photo-1927257.jpeg',
      count: '80+ Designs'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Shop by Category</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Explore our curated collections of exquisite gold jewelry, each piece crafted with precision and care.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((category) => (
            <div
              key={category.id}
              className="group cursor-pointer"
              onClick={() => navigate(`/category/${category.id}`)}
            >
              <div className="relative overflow-hidden rounded-2xl shadow-lg group-hover:shadow-2xl transition-all duration-300">
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                
                {/* Content */}
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <h3 className="text-2xl font-bold mb-2">{category.name}</h3>
                  <p className="text-sm opacity-90 mb-4">{category.count}</p>
                  
                  <button className="inline-flex items-center text-sm font-semibold bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full hover:bg-white/30 transition-colors group">
                    View All
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
