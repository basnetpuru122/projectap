import React, { useState } from 'react';

const Products: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  
  // Mock data for products
  const products = [
    { id: 1, name: 'Product 1', price: 99.99, category: 'Electronics', image: '' },
    { id: 2, name: 'Product 2', price: 149.99, category: 'Clothing', image: '' },
    { id: 3, name: 'Product 3', price: 79.99, category: 'Home', image: '' },
    { id: 4, name: 'Product 4', price: 199.99, category: 'Electronics', image: '' },
    { id: 5, name: 'Product 5', price: 59.99, category: 'Clothing', image: '' },
    { id: 6, name: 'Product 6', price: 129.99, category: 'Home', image: '' },
  ];
  
  // Mock data for categories
  const categories = ['all', 'Electronics', 'Clothing', 'Home'];
  
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6 text-primary">Our Products</h1>
      
      <div className="mb-8 flex flex-col md:flex-row gap-4">
        <div className="flex-1">
          <input
            type="text"
            placeholder="Search products..."
            className="w-full p-3 border border-gray-300 rounded-lg"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="w-full md:w-48">
          <select
            className="w-full p-3 border border-gray-300 rounded-lg"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            {categories.map(category => (
              <option key={category} value={category}>
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </option>
            ))}
          </select>
        </div>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProducts.map(product => (
          <div key={product.id} className="card">
            <div className="bg-gray-200 h-48 rounded-t-lg"></div>
            <div className="p-4">
              <h3 className="font-semibold text-lg mb-2">{product.name}</h3>
              <p className="text-gray-600 text-sm mb-2">{product.category}</p>
              <p className="text-gray-700 mb-4">High-quality product with excellent features.</p>
              <div className="flex justify-between items-center">
                <span className="font-bold text-primary">${product.price}</span>
                <div className="space-x-2">
                  <button className="btn-secondary text-sm">Add to Cart</button>
                  <button className="btn-primary text-sm">View Details</button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {filteredProducts.length === 0 && (
        <div className="text-center py-12">
          <p className="text-xl text-gray-600">No products found matching your criteria.</p>
        </div>
      )}
    </div>
  );
};

export default Products;