import React from 'react';
import Layout from '../components/Layout';
import Button from '../components/Button';
import { Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Cart() {
  const cartItems = [
    { name: "Hydrating Hair Oil", price: "$32.00", quantity: 1, image: "https://images.unsplash.com/photo-1608248593842-835fe8bd3b9c?auto=format&fit=crop&q=80&w=800" },
    { name: "Silk Hair Bonnet", price: "$22.00", quantity: 2, image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=800" }
  ];

  return (
    <Layout>
      <div className="bg-[#f8fafc] min-h-screen py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-[#1e3a8a] mb-10">Checkout</h1>
          
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Cart Items List */}
            <div className="lg:col-span-3 space-y-6">
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h2 className="text-xl font-bold text-[#1e3a8a] mb-6">Your Cart ({cartItems.length} items)</h2>
                <div className="space-y-6">
                  {cartItems.map((item, index) => (
                    <div key={index} className="flex items-center space-x-4 border-b border-gray-50 pb-6 last:border-0 last:pb-0">
                      <div className="w-24 h-24 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-grow">
                        <h3 className="text-lg font-semibold text-gray-900">{item.name}</h3>
                        <p className="text-[#db2777] font-bold mt-1">{item.price}</p>
                        <div className="flex items-center mt-3 text-sm text-gray-500">
                          <span>Qty: {item.quantity}</span>
                        </div>
                      </div>
                      <button className="text-gray-400 hover:text-red-500 transition-colors">
                        <Trash2 size={20} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Checkout Form & Order Summary */}
            <div className="lg:col-span-2">
              <div className="glass-panel rounded-3xl p-8 sticky top-28">
                <h2 className="text-xl font-bold text-[#1e3a8a] mb-6">Order Details</h2>
                
                <form className="space-y-4 mb-8">
                  <div>
                    <label className="text-xs font-semibold text-gray-500 uppercase">Full Name</label>
                    <input required type="text" placeholder="Jane Doe" className="w-full mt-1 p-3 bg-white/50 border border-white focus:border-[#db2777] rounded-xl outline-none text-sm transition-colors" />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-gray-500 uppercase">Phone Number</label>
                    <input required type="tel" placeholder="(555) 000-0000" className="w-full mt-1 p-3 bg-white/50 border border-white focus:border-[#db2777] rounded-xl outline-none text-sm transition-colors" />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-gray-500 uppercase">Delivery Address</label>
                    <textarea required rows="3" placeholder="123 Street Name, City, State..." className="w-full mt-1 p-3 bg-white/50 border border-white focus:border-[#db2777] rounded-xl outline-none text-sm transition-colors resize-none"></textarea>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-gray-500 uppercase">Payment Method</label>
                    <div className="mt-2 space-y-2">
                      <label className="flex items-center space-x-3 bg-white/50 p-3 rounded-xl border border-white cursor-pointer hover:border-[#db2777]">
                        <input type="radio" name="payment" value="pod" className="text-[#db2777] focus:ring-[#db2777]" defaultChecked />
                        <span className="text-sm text-gray-700 font-medium">Pay on Delivery</span>
                      </label>
                      <label className="flex items-center space-x-3 bg-white/50 p-3 rounded-xl border border-white cursor-pointer hover:border-[#db2777]">
                        <input type="radio" name="payment" value="whatsapp" className="text-[#db2777] focus:ring-[#db2777]" />
                        <span className="text-sm text-gray-700 font-medium">Contact via WhatsApp</span>
                      </label>
                    </div>
                  </div>
                </form>

                <div className="border-t border-gray-200 pt-6 space-y-3 mb-6">
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>Subtotal</span>
                    <span>$76.00</span>
                  </div>
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>Shipping</span>
                    <span>$5.00</span>
                  </div>
                  <div className="flex justify-between text-lg font-bold text-gray-900 border-t border-gray-100 pt-3">
                    <span>Total</span>
                    <span className="text-[#db2777]">$81.00</span>
                  </div>
                </div>

                <Button variant="primary" className="w-full shadow-lg">Place Order</Button>
                <div className="mt-4 text-center">
                  <Link to="/shop" className="text-sm text-gray-500 hover:text-[#1e3a8a] transition-colors">Continue Shopping</Link>
                </div>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </Layout>
  );
}
