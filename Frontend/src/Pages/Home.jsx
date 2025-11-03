import React, { useState } from "react";
import { useNavigate } from 'react-router-dom';

import BiryaniImage from "../assets/biryani2.jpg";
import ChickenBiryaniStory from "./ChickenBiryaniStory";
import Blog from "./Blog";

// Images
import ChickenImg from "../assets/biryani1.jpg";
import MuttonImg from "../assets/muton.webp";
import LolipopImg from "../assets/lolipop.webp";
import ButterImg from "../assets/butter.jpg";
import prawnImg from "../assets/prawn.jpg";
import fishImg from "../assets/fish.jpg";

// Menu Items
const menuItems = [
  { id: 1, name: "Chicken Biryani", description: "Traditional basmati rice cooked with tender chicken and spices.", price: 12.99, image: ChickenImg },
  { id: 2, name: "Mutton Biryani", description: "Slow-cooked mutton layered with fragrant rice.", price: 14.99, image: MuttonImg },
  { id: 3, name: "Lollipop Biryani", description: "Crispy chicken lollipops tossed in spicy masala rice.", price: 10.99, image: LolipopImg },
  { id: 4, name: "Butter Chicken", description: "Creamy tomato gravy with tender chicken pieces.", price: 11.99, image: ButterImg },
  { id: 5, name: "Prawn Biryani", description: "Juicy prawns layered with aromatic saffron rice and southern spices.", price: 13.49, image: prawnImg },
  { id: 6, name: "Fish Biryani", description: "Flavorful fish fillets cooked with basmati rice and herbs.", price: 12.79, image: fishImg },
];

const Home = () => {
  const [cart, setCart] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);
  const navigate = useNavigate(); // ✅ Correct usage

  const handleAddToCart = (item) => {
    setCart([...cart, item]);
    alert(`${item.name} added to cart!`);
  };

  const handleBack = () => setSelectedItem(null);

  const handleReservation = () => {
    navigate('/reservation'); // ✅ Navigates to reservation page
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-screen bg-gradient-to-r from-yellow-400 via-red-500 to-yellow-600 flex items-center justify-center text-center px-4">
        <img src={BiryaniImage} alt="Chicken Biryani" className="absolute inset-0 w-full h-full object-cover opacity-70" />
        <div className="relative z-10 max-w-3xl text-white">
          <h1 className="text-5xl font-extrabold drop-shadow-lg mb-4">Delicious Chicken Biryani</h1>
          <p className="text-lg mb-8 drop-shadow-md">
            Experience the rich flavors of traditional Indian cuisine with our authentic Chicken Biryani.
          </p>
          <button
            onClick={handleReservation}
            className="bg-white text-red-600 font-semibold px-6 py-3 rounded-full shadow-lg hover:bg-yellow-400 hover:text-white transition duration-300"
          >
            Book a Table
          </button>
        </div>
      </section>

      {/* Biryani Story */}
      <section className="bg-yellow-50 py-16 px-6 border-t border-yellow-200">
        <h2 className="text-3xl font-bold text-center mb-8 text-red-600">🍴 Welcome to the Biryani Chronicles</h2>
        <ChickenBiryaniStory />
      </section>

      {/* Menu Section */}
      <section className="bg-yellow-50 py-16 px-6">
        <h2 className="text-3xl font-bold text-center mb-8 text-red-600">⭐ Popular Dishes</h2>

        {selectedItem ? (
          <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-lg p-6 text-center">
            <img src={selectedItem.image} alt={selectedItem.name} className="w-full h-64 object-cover rounded mb-4" />
            <h3 className="text-2xl font-bold text-gray-800 mb-2">{selectedItem.name}</h3>
            <p className="text-gray-600 mb-3">{selectedItem.description}</p>
            <p className="text-red-500 text-xl font-bold mb-4">${selectedItem.price.toFixed(2)}</p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <button onClick={() => handleAddToCart(selectedItem)} className="bg-red-500 text-white px-6 py-2 rounded hover:bg-red-600 transition">Add to Cart</button>
              <button onClick={handleBack} className="bg-gray-300 text-gray-800 px-6 py-2 rounded hover:bg-gray-400 transition">Back to Menu</button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto ">
            {menuItems.map((item) => (
              <div key={item.id} className="bg-white rounded-lg shadow-md hover:shadow-xl transition overflow-hidden cursor-pointer transition-transform duration-300 ease-in-out hover:scale-105 hover:shadow-[0_10px_24px_rgba(37,126,222,0.3)]" onClick={() => setSelectedItem(item)}>
                <img src={item.image} alt={item.name} className="w-full h-48 object-cover" />
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">{item.name}</h3>
                  <p className="text-gray-600 mb-2">{item.description}</p>
                  <p className="text-red-500 font-bold text-lg">${item.price.toFixed(2)}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <Blog />
    </div>
  );
};

export default Home;
