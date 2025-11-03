// src/components/ChickenBiryaniStory.jsx
import React from 'react';
import biryaniImage from '../assets/biryani3.jpg'; // adjust if your path is different
import './style.css'

const ChickenBiryaniStory = () => {
  return (
    <div className="biryani-container">
      <img src={biryaniImage} alt="Chicken Biryani" className="biryani-image" />
      <div className="biryani-text">
        <h2>🍛 The Tale of Chicken Biryani</h2>
        <p>
          Chicken Biryani isn’t just a dish—it's a celebration of culture and flavor.
          Originating from Persian and Mughal influences, it became a staple in South Asian cuisine.
        </p>
        <p>
          The magic lies in layering marinated chicken, aromatic basmati rice, caramelized onions,
          saffron, and spices, then slow-cooking it for the perfect bite.
        </p>
        <p>
          From the royal kitchens of Hyderabad to the streets of Karachi, Chicken Biryani unites
          food lovers with every flavorful spoonful.
        </p>
      </div>
    </div>
  );
};

export default ChickenBiryaniStory;
