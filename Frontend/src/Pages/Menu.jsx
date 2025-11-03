// src/components/Menu.jsx
import React from "react";
import { useCart } from "../context/CartContext";

const Menu = ({ item }) => {
  const { cartItems, addToCart, removeFromCart } = useCart();

  const isInCart = cartItems.some((cartItem) => cartItem.name === item.name);

  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden">
      <img src={item.image} alt={item.name} className="w-full h-48 object-cover" />
      <div className="p-4">
        <h2 className="text-xl font-semibold">{item.name}</h2>
        <p className="text-gray-600">{item.description}</p>
        <div className="mt-2 text-lg font-bold">₹{item.price}</div>
        <button
          type="button"
          className={`mt-4 ${
            isInCart ? "bg-red-600 hover:bg-red-700" : "bg-green-600 hover:bg-green-700"
          } text-white font-semibold py-2 px-4 rounded`}
          onClick={() => {
            if (isInCart) {
              removeFromCart(item);
            } else {
              addToCart(item);
            }
          }}
        >
          {isInCart ? "Remove from Cart" : "Add to Cart"}
        </button>
      </div>
    </div>
  );
};

export default Menu;
