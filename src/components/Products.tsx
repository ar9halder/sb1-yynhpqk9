import React, { useState } from 'react';
import { Filter, Star } from 'lucide-react';

const Products: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const products = [
    {
      id: 1,
      name: 'Luxury Velvet Sofa',
      price: 1299,
      category: 'sofa',
      image: 'https://images.pexels.com/photos/1148955/pexels-photo-1148955.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
      rating: 4.9
    },
    {
      id: 2,
      name: 'Modern Platform Bed',
      price: 899,
      category: 'bed',
      image: 'https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
      rating: 4.8
    },
    {
      id: 3,
      name: 'Ergonomic Office Chair',
      price: 449,
      category: 'chair',
      image: 'https://images.pexels.com/photos/586763/pexels-photo-586763.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
      rating: 4.7
    },
    {
      id: 4,
      name: 'Oak Dining Table',
      price: 799,
      category: 'table',
      image: 'https://images.pexels.com/photos/1099816/pexels-photo-1099816.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
      rating: 4.9
    },
    {
      id: 5,
      name: 'Sectional Corner Sofa',
      price: 1899,
      category: 'sofa',
      image: 'https://images.pexels.com/photos/276583/pexels-photo-276583.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
      rating: 4.8
    },
    {
      id: 6,
      name: 'King Size Upholstered Bed',
      price: 1199,
      category: 'bed',
      image: 'https://images.pexels.com/photos/271816/pexels-photo-271816.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
      rating: 4.9
    },
    {
      id: 7,
      name: 'Designer Accent Chair',
      price: 349,
      category: 'chair',
      image: 'https://images.pexels.com/photos/1571459/pexels-photo-1571459.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
      rating: 4.6
    },
    {
      id: 8,
      name: 'Glass Coffee Table',
      price: 299,
      category: 'table',
      image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
      rating: 4.7
    }
  ];

  const categories = [
    { id: 'all', name: 'All Products' },
    { id: 'sofa', name: 'Sofas' },
    { id: 'bed', name: 'Beds' },
    { id: 'chair', name: 'Chairs' },
    { id: 'table', name: 'Tables' }
  ];

  const filteredProducts = selectedCategory === 'all' 
    ? products 
    : products.filter(product => product.category === selectedCategory);

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Products
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover our extensive collection of premium furniture pieces
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <div className="flex items-center mr-4 text-gray-700">
            <Filter className="h-5 w-5 mr-2" />
            <span className="font-medium">Filter by:</span>
          </div>
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                selectedCategory === category.id
                  ? 'bg-maroon-600 text-white shadow-lg transform scale-105'
                  : 'bg-gray-100 text-gray-700 hover:bg-maroon-100 hover:text-maroon-700'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transform hover:scale-105 transition-all duration-300 cursor-pointer"
            >
              <div className="relative overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 flex items-center">
                  <Star className="h-4 w-4 text-yellow-400 fill-current mr-1" />
                  <span className="text-sm font-medium">{product.rating}</span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-maroon-600 transition-colors duration-300">
                  {product.name}
                </h3>
                <p className="text-2xl font-bold text-maroon-600">
                  ${product.price.toLocaleString()}
                </p>
                <button className="w-full mt-4 bg-maroon-600 text-white py-2 rounded-lg hover:bg-maroon-700 transition-colors duration-300 font-medium">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;