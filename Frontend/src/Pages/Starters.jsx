import React, { useState } from "react";
import { useCart } from "../context/CartContext";
import startImg from '../assets/starter.jpg';
import tikkaImg from '../assets/tikka.jpg';
import tandooriImg from '../assets/tandoori.webp';
import dryImg from '../assets/dry boneless.webp';
import lolipopImg from '../assets/chickenlollipop.png';
import kfcImg from '../assets/kfc.jpg';
import { useNavigate } from 'react-router-dom';


const Starters = () => {
  const [hoveredItem, setHoveredItem] = useState(null);
  const [showCombo, setShowCombo] = useState(false);
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const items = [
    {
      id: 1,
      name: 'Chicken Fry',
      description: 'Crispy golden chicken pieces marinated in aromatic spices and deep-fried to perfection',
      price: 149,
      image: startImg,
      category: 'Signature',
      spiceLevel: 'Medium',
      cookTime: '15 min'
    },
    {
      id: 2,
      name: 'Chicken Tikka',
      description: 'Tender chicken chunks marinated in yogurt and spices, grilled in traditional tandoor',
      price: 129,
      image: tikkaImg,
      category: 'Grilled',
      spiceLevel: 'Mild',
      cookTime: '20 min'
    },
    {
      id: 3,
      name: 'Chicken Tandoori',
      description: 'Whole chicken marinated overnight in special tandoori masala and roasted to smoky perfection',
      price: 179,
      image: tandooriImg,
      category: 'Tandoori',
      spiceLevel: 'Hot',
      cookTime: '25 min'
    },
    {
      id: 4,
      name: 'Chicken Wings',
      description: 'Juicy chicken wings tossed in our signature spicy sauce with herbs and seasonings',
      price: 159,
      image: dryImg,
      category: 'Signature',
      spiceLevel: 'Hot',
      cookTime: '18 min'
    },
    {
      id: 5,
      name: 'Chicken Lollipop',
      description: 'Drumettes shaped like lollipops, coated in special batter and fried until golden crispy',
      price: 139,
      image: lolipopImg,
      category: 'Special',
      spiceLevel: 'Medium',
      cookTime: '12 min'
    },
    {
      id: 6,
      name: 'Chicken KFC',
      description: 'Drumettes shaped like lollipops, coated in special batter and fried until golden crispy',
      price: 499,
      image: kfcImg,
      category: 'Special',
      spiceLevel: 'Medium',
      cookTime: '12 min'
    },
  ];

  const comboItem = {
    id: 999,
    name: "Chef's Special Combo",
    description: "Any 3 starters of your choice",
    price: 399,
    image: startImg,
    category: 'Combo',
    spiceLevel: 'Varies',
    cookTime: '30 min'
  };

  const getSpiceLevelColor = (level) => {
    switch(level) {
      case 'Mild': return 'bg-green-100 text-green-700';
      case 'Medium': return 'bg-yellow-100 text-yellow-700';
      case 'Hot': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getCategoryColor = (category) => {
    switch(category) {
      case 'Signature': return 'bg-purple-100 text-purple-700';
      case 'Grilled': return 'bg-orange-100 text-orange-700';
      case 'Tandoori': return 'bg-red-100 text-red-700';
      case 'Special': return 'bg-blue-100 text-blue-700';
      case 'Combo': return 'bg-pink-100 text-pink-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-red-50 to-yellow-50">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Our Featured Starters
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-red-500 to-orange-500 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map((item) => (
            <div
              key={item.id}
              className={`bg-white rounded-2xl shadow-lg overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-2xl ${
                hoveredItem === item.id ? 'ring-4 ring-red-200' : ''
              }`}
              onMouseEnter={() => setHoveredItem(item.id)}
              onMouseLeave={() => setHoveredItem(null)}
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                />
                <div className="absolute top-4 left-4 flex gap-2">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getCategoryColor(item.category)}`}>
                    {item.category}
                  </span>
                </div>
                <div className="absolute top-4 right-4">
                  <div className="bg-white bg-opacity-90 backdrop-blur-sm rounded-full p-2">
                    <span className="text-2xl">❤️</span>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-bold text-gray-800 hover:text-red-600 transition-colors">
                    {item.name}
                  </h3>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-red-600">₹{item.price}</div>
                  </div>
                </div>

                <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                  {item.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getSpiceLevelColor(item.spiceLevel)}`}>
                    🌶️ {item.spiceLevel}
                  </span>
                  <span className="px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700">
                    ⏱️ {item.cookTime}
                  </span>
                </div>

                <div className="flex gap-3">
                  <button
                    className="flex-1 bg-gradient-to-r from-red-500 to-orange-500 text-white py-3 px-4 rounded-xl font-medium hover:from-red-600 hover:to-orange-600 transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl"
                    onClick={() => addToCart(item)}
                  >
                    Add to Cart
                  </button>
                  <button className="p-3 border-2 border-red-200 text-red-600 rounded-xl hover:bg-red-50 transition-colors">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  </button>
                </div>

              </div>
            </div>
          ))}
        </div>

        {/* Combo Deal Section */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-red-600 to-orange-600 text-white rounded-2xl p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">Can't Decide?</h3>
            <p className="text-lg mb-6 opacity-90">
              Try our Chef's Special Combo - Get any 3 starters for just ₹399
            </p>
            <button
              className="bg-white text-red-600 py-3 px-8 rounded-xl font-bold hover:bg-gray-100 transition-colors transform hover:scale-105"
              onClick={() => setShowCombo(!showCombo)}
            >
              {showCombo ? 'Hide Combo Details' : 'View Combo Deals'}
            </button>
          </div>

          {/* Combo Details Toggle */}
          {showCombo && (
            <div className="mt-8 bg-white p-6 rounded-2xl shadow-lg max-w-2xl mx-auto text-left space-y-4">
              <h4 className="text-xl font-semibold text-red-600">Combo Details</h4>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>Choose any 3 starters from our menu</li>
                <li>Special discounted price: <strong>₹399</strong></li>
                <li>Available for dine-in and takeaway</li>
                <li>Includes mint chutney and onion salad</li>
                <li>Cooked fresh upon order</li>
              </ul>
              <button
                className="bg-white text-red-600 py-3 px-8 rounded-xl font-bold hover:bg-gray-100 transition-colors transform hover:scale-105"
                onClick={() => navigate('/combo')}
                >
                View Combo Deals
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Starters;
