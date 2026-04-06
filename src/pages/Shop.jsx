import React from 'react';
import Layout from '../components/Layout';
import ProductCard from '../components/ProductCard';

export default function Shop() {
  const products = [
    { name: "Lash Cleanser Kit", price: "$25.00", image: "https://images.unsplash.com/photo-1629198688000-71f23e745b6e?auto=format&fit=crop&q=80&w=800" },
    { name: "Hydrating Hair Oil", price: "$32.00", image: "https://images.unsplash.com/photo-1608248593842-835fe8bd3b9c?auto=format&fit=crop&q=80&w=800" },
    { name: "Edge Control Gel", price: "$15.00", image: "https://images.unsplash.com/photo-1596462502278-27bf85033e5a?auto=format&fit=crop&q=80&w=800" },
    { name: "Cuticle Oil Pen", price: "$12.00", image: "https://images.unsplash.com/photo-1512496015851-a1c81591fbee?auto=format&fit=crop&q=80&w=800" },
    { name: "Silk Hair Bonnet", price: "$22.00", image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=800" },
    { name: "Professional Detangling Brush", price: "$18.00", image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800" },
    { name: "Growth Serum", price: "$45.00", image: "https://images.unsplash.com/photo-1601049541289-9b1b7ceb10c6?auto=format&fit=crop&q=80&w=800" },
    { name: "Shea Butter Moisturizer", price: "$28.00", image: "https://images.unsplash.com/photo-1611090150917-802c31e24bc3?auto=format&fit=crop&q=80&w=800" }
  ];

  return (
    <Layout>
      <div className="bg-[#f8fafc] min-h-screen py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-[#1e3a8a] mb-4">Shop Professional Products</h1>
            <p className="text-gray-500 max-w-2xl mx-auto text-lg">
              Maintain your salon-perfect look at home with our curated collection of premium beauty essentials.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {products.map((product, index) => (
              <ProductCard
                key={index}
                name={product.name}
                price={product.price}
                image={product.image}
              />
            ))}
          </div>

        </div>
      </div>
    </Layout>
  );
}
