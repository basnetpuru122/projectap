import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-primary text-white py-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4 text-accent">A.P. Enterprises</h3>
            <p className="text-gray-300">
              Your trusted partner for import/export services and multi-selling solutions.
            </p>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-300 hover:text-accent transition-colors">Home</Link></li>
              <li><Link to="/about" className="text-gray-300 hover:text-accent transition-colors">About Us</Link></li>
              <li><Link to="/products" className="text-gray-300 hover:text-accent transition-colors">Products</Link></li>
              <li><Link to="/contact" className="text-gray-300 hover:text-accent transition-colors">Contact</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Customer Service</h4>
            <ul className="space-y-2">
              <li><Link to="/orders" className="text-gray-300 hover:text-accent transition-colors">My Orders</Link></li>
              <li><Link to="/refund-policy" className="text-gray-300 hover:text-accent transition-colors">Refund Policy</Link></li>
              <li><Link to="/terms" className="text-gray-300 hover:text-accent transition-colors">Terms & Conditions</Link></li>
              <li><Link to="/privacy" className="text-gray-300 hover:text-accent transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
            <address className="not-italic text-gray-300">
              <p className="mb-2">123 Business Street</p>
              <p className="mb-2">Kathmandu, Nepal</p>
              <p className="mb-2">Email: info@apenterprises.com</p>
              <p>Phone: +977-1-1234567</p>
            </address>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-6 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} A.P. Enterprises. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;