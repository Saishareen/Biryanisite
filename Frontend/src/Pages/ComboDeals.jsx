import React from 'react';
import { useCart } from '../context/CartContext';
import comboImg from '../assets/starter.jpg'; // or a specific combo image

const ComboDeals = () => {
  const { addToCart } = useCart();

  const comboItem = {
    id: 999,
    name: "Chef's Special Combo",
    description: "Any 3 starters of your choice",
    price: 399,
    image: comboImg,
    category: 'Combo',
    spiceLevel: 'Varies',
    cookTime: '30 min'
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-red-50 to-yellow-50 py-16 px-4">
      <div className="max-w-3xl mx-auto bg-white p-8 rounded-2xl shadow-lg">
        <h2 className="text-3xl font-bold text-red-600 mb-4">Chef's Special Combo</h2>
        <img src={comboItem.image} alt={comboItem.name} className="w-full h-64 object-cover rounded-xl mb-6" />
        <p className="text-gray-700 text-lg mb-4">{comboItem.description}</p>
        <ul className="list-disc list-inside mb-6 text-gray-700">
          <li>Choose any 3 starters</li>
          <li>Includes mint chutney and onion salad</li>
          <li>Special combo price: ₹399</li>
          <li>Freshly prepared upon order</li>
        </ul>
        <button
          className="bg-gradient-to-r from-red-500 to-orange-500 text-white py-3 px-6 rounded-xl font-medium hover:from-red-600 hover:to-orange-600 transition transform hover:scale-105"
          onClick={() => addToCart(comboItem)}
        >
          Add Combo to Cart
        </button>
      </div>
    </div>
  );
};

export default ComboDeals;
