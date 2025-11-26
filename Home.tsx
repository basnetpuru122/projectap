import React from 'react';

const Home: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <section className="hero bg-secondary rounded-lg p-8 mb-12 text-center">
        <h1 className="text-4xl font-bold text-primary mb-4">Welcome to A.P. Enterprises</h1>
        <p className="text-xl text-gray-700 mb-6">
          Your trusted partner for import/export services and multi-selling solutions
        </p>
        <button className="btn-primary text-lg px-6 py-3">
          Explore Our Products
        </button>
      </section>

      <section className="mb-12">
        <h2 className="text-3xl font-bold text-center mb-8 text-primary">Our Services</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="card p-6">
            <h3 className="text-xl font-semibold mb-4 text-primary">Import/Export</h3>
            <p className="text-gray-700">
              We facilitate seamless import and export operations across international markets.
            </p>
          </div>
          <div className="card p-6">
            <h3 className="text-xl font-semibold mb-4 text-primary">Multi-Selling</h3>
            <p className="text-gray-700">
              Expand your reach by selling across multiple platforms and marketplaces.
            </p>
          </div>
          <div className="card p-6">
            <h3 className="text-xl font-semibold mb-4 text-primary">Supply Chain</h3>
            <p className="text-gray-700">
              End-to-end supply chain solutions tailored to your business needs.
            </p>
          </div>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-3xl font-bold text-center mb-8 text-primary">Featured Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((item) => (
            <div key={item} className="card">
              <div className="bg-gray-200 h-48 rounded-t-lg"></div>
              <div className="p-4">
                <h3 className="font-semibold text-lg mb-2">Product {item}</h3>
                <p className="text-gray-600 text-sm mb-4">High-quality product description</p>
                <div className="flex justify-between items-center">
                  <span className="font-bold text-primary">$99.99</span>
                  <button className="btn-secondary text-sm">Add to Cart</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-3xl font-bold text-center mb-8 text-primary">Our Partners</h2>
        <div className="flex flex-wrap justify-center gap-8">
          {[1, 2, 3, 4, 5].map((partner) => (
            <div key={partner} className="bg-gray-200 h-16 w-32 rounded-lg flex items-center justify-center">
              <span className="text-gray-500">Partner {partner}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;