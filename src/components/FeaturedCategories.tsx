import React from 'react';
import { Sofa, Bed, Armchair, Table } from 'lucide-react';

const FeaturedCategories: React.FC = () => {
  const categories = [
    {
      id: 'sofa',
      name: 'Sofas',
      icon: Sofa,
      image: 'https://images.pexels.com/photos/1148955/pexels-photo-1148955.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop',
      description: 'Comfortable and stylish seating solutions'
    },
    {
      id: 'bed',
      name: 'Beds',
      icon: Bed,
      image: 'https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop',
      description: 'Luxury beds for peaceful sleep'
    },
    {
      id: 'chair',
      name: 'Chairs',
      icon: Armchair,
      image: 'https://images.pexels.com/photos/586763/pexels-photo-586763.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop',
      description: 'Ergonomic and designer chairs'
    },
    {
      id: 'table',
      name: 'Tables',
      icon: Table,
      image: 'https://images.pexels.com/photos/1099816/pexels-photo-1099816.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop',
      description: 'Elegant tables for every space'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Featured Categories
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Explore our carefully curated collection of premium furniture pieces
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((category) => {
            const IconComponent = category.icon;
            return (
              <div
                key={category.id}
                className="group cursor-pointer transform hover:scale-105 transition-all duration-300"
              >
                <div className="relative overflow-hidden rounded-2xl shadow-lg">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-6 left-6 text-white">
                    <IconComponent className="h-8 w-8 mb-2 text-maroon-300" />
                    <h3 className="text-2xl font-bold mb-1">{category.name}</h3>
                    <p className="text-sm opacity-90">{category.description}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FeaturedCategories;