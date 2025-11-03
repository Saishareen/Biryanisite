import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Logo from "../assets/biryanilogo.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSearch, faShoppingCart } from "@fortawesome/free-solid-svg-icons";
import LoginModal from "../Pages/LoginModal";
import RegisterModal from "../Pages/RegisterModal";
import { useCart } from "../context/CartContext";
// import Starters from "../Pages/Starters";

const Header = () => {
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const [menuDropdownOpen, setMenuDropdownOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const navigate = useNavigate();
   const { cartItems } = useCart();

  const handleSearch = (e) => {
    if (e.key === "Enter" && searchTerm.trim()) {
      navigate(`/search?query=${encodeURIComponent(searchTerm)}`);
    }
  };

  return (
    <>
      <header className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 shadow-lg z-50 relative">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          {/* Logo and Search */}
          <div className="flex items-center space-x-6 flex-1">
            <div className="w-16 h-16">
              <Link to="/">
                <img
                  src={Logo}
                  alt="Logo"
                  className="w-full h-full object-contain"
                />
              </Link>
            </div>

            <div className="relative w-full max-w-md">
              {/* <input
                type="text"
                placeholder="Search items..."
                className="w-[300px] pl-10 pr-4 py-2 bg-transparent border border-white border-opacity-40 rounded-md text-white placeholder-white placeholder-opacity-75 focus:outline-none focus:ring-2 focus:ring-yellow-300"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyDown={handleSearch}
              /> */}
              {/* <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                <FontAwesomeIcon icon={faSearch} />
              </div> */}
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center space-x-6 text-lg relative">
            <Link to="/">Home</Link>

            {/* Menu Dropdown */}
            <div className="relative">
              <button
                onClick={() => setMenuDropdownOpen(!menuDropdownOpen)}
                className="hover:text-blue-600 focus:outline-none"
              >
                Menu
              </button>
              {menuDropdownOpen && (
                <div className="absolute bg-white border mt-2 shadow-lg rounded-md py-2 w-48 z-50">
                  <Link
                    to="/menu/starters"
                    className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
                    onClick={() => setMenuDropdownOpen(false)}
                  >
                    Starters
                  </Link>
                  <Link
                    to="/menu/chicken-biryani"
                    className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
                    onClick={() => setMenuDropdownOpen(false)}
                  >
                    Chicken biryani
                  </Link>
                  <Link
                    to="/menu/tandoori"
                    className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
                    onClick={() => setMenuDropdownOpen(false)}
                  >
                    Tandoori Chicken Biryani
                  </Link>
                  <Link
                    to="/menu/lollipop"
                    className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
                    onClick={() => setMenuDropdownOpen(false)}
                  >
                    Lolipop Biryani
                  </Link>
                  {/* <Link
                    to="/menu/beverages"
                    className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
                    onClick={() => setMenuDropdownOpen(false)}
                  >
                    Chicken Fry Biryani
                  </Link> */}
                  {/* <Link
                    to="/menu/beverages"
                    className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
                    onClick={() => setMenuDropdownOpen(false)}
                  >
                    Chicken TikkaBiryani
                  </Link>
                  <Link
                    to="/menu/beverages"
                    className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
                    onClick={() => setMenuDropdownOpen(false)}
                  >
                    Chicken Kabab Biryani
                  </Link>
                  <Link
                    to="/menu/beverages"
                    className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
                    onClick={() => setMenuDropdownOpen(false)}
                  >
                    Dum Biryani
                  </Link> */}
                </div>
              )}
            </div>

            <Link to="/reservation">Reservation</Link>
            <Link to="/blog">Blog</Link>
            <Link to="/contact">Contact</Link>
          </div>

          {/* Login and Cart */}
          <div className="flex items-center space-x-6 ml-auto text-lg">
            <button
              className="text-black font-poppins"
              onClick={() => {
                setShowLogin(true);
                setShowRegister(false);
              }}
            >
              Login
            </button>
            <div className="relative">
              <Link to="/cart" className="text-white text-xl hover:text-yellow-300">
              <FontAwesomeIcon icon={faShoppingCart} />
              {cartItems.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full px-2 text-xs font-bold">
              {cartItems.length}
              </span>
             )}
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Modals */}
      {showLogin && (
        <LoginModal
          onClose={() => setShowLogin(false)}
          onSwitch={() => {
            setShowLogin(false);
            setShowRegister(true);
          }}
        />
      )}
      {showRegister && (
        <RegisterModal
          onClose={() => setShowRegister(false)}
          onSwitch={() => {
            setShowRegister(false);
            setShowLogin(true);
          }}
        />
      )}
    </>
  );
};

export default Header;
