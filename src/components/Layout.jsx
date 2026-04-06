import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';

export default function Layout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-[#fafafa] antialiased">
      <Navbar />
      <main className="flex-grow flex flex-col pt-[72px]">
        {children}
      </main>
      <Footer />
    </div>
  );
}