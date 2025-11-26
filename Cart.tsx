import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Cart: React.FC = () => {
  // Mock cart data
  const [cartItems, setCartItems] = useState([
    { id: 1, name: 'Product 1', price: 99.99, quantity: 2, image: '' },
    { id: 2, name: 'Product 2', price: 149.99, quantity: 1, image: '' },
  ]);

  const updateQuantity = (id: number, newQuantity: number) => {
    if (newQuantity < 1) return;
    setCartItems(cartItems.map(item => 
      item.id === id ? { ...item, quantity: newQuantity } : item
    ));
  };

  const removeItem = (id: number) => {
    setCartItems(cartItems.filter(item => item.id !== id));
  };

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = 10.00;
  const tax = subtotal * 0.1;
  const total = subtotal + shipping + tax;

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6 text-primary">Your Shopping Cart</h1>
      
      {cartItems.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-xl text-gray-600 mb-6">Your cart is empty</p>
          <Link to="/products" className="btn-primary px-6 py-3">
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="card">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left p-4">Product</th>
                    <th className="text-center p-4">Price</th>
                    <th className="text-center p-4">Quantity</th>
                    <th className="text-right p-4">Total</th>
                    <th className="p-4"></th>
                  </tr>
                </thead>
                <tbody>
                  {cartItems.map(item => (
                    <tr key={item.id} className="border-b">
                      <td className="p-4">
                        <div className="flex items-center">
                          <div className="bg-gray-200 w-16 h-16 rounded mr-4"></div>
                          <div>
                            <h3 className="font-semibold">{item.name}</h3>
                          </div>
                        </div>
                      </td>
                      <td className="text-center p-4">${item.price.toFixed(2)}</td>
                      <td className="text-center p-4">
                        <div className="flex items-center justify-center">
                          <button 
                            className="w-8 h-8 rounded-full bg-gray-200"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          >
                            -
                          </button>
                          <span className="mx-2 w-10 text-center">{item.quantity}</span>
                          <button 
                            className="w-8 h-8 rounded-full bg-gray-200"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          >
                            +
                          </button>
                        </div>
                      </td>
                      <td className="text-right p-4">${(item.price * item.quantity).toFixed(2)}</td>
                      <td className="p-4">
                        <button 
                          className="text-red-600 hover:text-red-800"
                          onClick={() => removeItem(item.id)}
                        >
                          Remove
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          
          <div>
            <div className="card p-6">
              <h2 className="text-2xl font-semibold mb-4">Order Summary</h2>
              
              <div className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span>${shipping.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Tax</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between border-t pt-3 font-semibold text-lg">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>
              
              <Link to="/checkout" className="btn-primary w-full py-3 text-center block mb-4">
                Proceed to Checkout
              </Link>
              
              <Link to="/products" className="text-primary hover:underline block text-center">
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;