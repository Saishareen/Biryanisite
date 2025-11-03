import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPhone, faEnvelope, faLocationDot, faHeart, faClock, faUtensils } from '@fortawesome/free-solid-svg-icons';
import { faFacebookF, faTwitter, faInstagram, faLinkedinIn } from '@fortawesome/free-brands-svg-icons';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setEmail('');
      setTimeout(() => setIsSubscribed(false), 3000);
    }
  };

  return (
    <footer className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-red-500 to-orange-500 transform rotate-12 scale-150"></div>
      </div>
      
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-red-500/10 to-orange-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-orange-500/10 to-yellow-500/10 rounded-full blur-3xl"></div>

      <div className="relative container mx-auto px-4 py-16">
        {/* Top Section */}
       

        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          
          {/* About Section */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <span className="w-8 h-8 bg-gradient-to-r from-red-500 to-orange-500 rounded-full flex items-center justify-center">
                <FontAwesomeIcon icon={faHeart} className="text-sm" />
              </span>
              About Us
            </h3>
            <p className="text-gray-300 leading-relaxed">
              We are a premier restaurant offering authentic flavors with modern techniques. Our commitment to quality ingredients and exceptional service makes every meal memorable.
            </p>
            <div className="flex items-center gap-4 text-sm text-gray-400">
              <div className="flex items-center gap-1">
                <FontAwesomeIcon icon={faClock} />
                <span>Est. 2020</span>
              </div>
              <div className="flex items-center gap-1">
                <FontAwesomeIcon icon={faHeart} />
                <span>5000+ Happy Customers</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <span className="w-8 h-8 bg-gradient-to-r from-orange-500 to-yellow-500 rounded-full flex items-center justify-center">
                <FontAwesomeIcon icon={faUtensils} className="text-sm" />
              </span>
              Quick Links
            </h3>
            <ul className="space-y-3">
              {[
                { name: 'Home', href: '/' },
                { name: 'Menu', href: '/menu' },
                { name: 'Reservation', href: '/reservation' },
                { name: 'Contact', href: '/contact' },
                { name: 'Blog', href: '/blog' },
                { name: 'About', href: '/about' }
              ].map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href}
                    className="text-gray-300 hover:text-white transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 bg-orange-500 rounded-full group-hover:w-2 transition-all duration-200"></span>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <span className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                <FontAwesomeIcon icon={faLocationDot} className="text-sm" />
              </span>
              Contact Us
            </h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3 text-gray-300">
                <div className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center mt-1">
                  <FontAwesomeIcon icon={faLocationDot} className="text-orange-500 text-sm" />
                </div>
                <div>
                  <p className="font-medium">123 Culinary Street</p>
                  <p className="text-sm text-gray-400">New York, NY 10001</p>
                </div>
              </div>
              <div className="flex items-center gap-3 text-gray-300">
                <div className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center">
                  <FontAwesomeIcon icon={faPhone} className="text-green-500 text-sm" />
                </div>
                <div>
                  <p className="font-medium">+1 (234) 567-8900</p>
                  <p className="text-sm text-gray-400">Mon-Sun: 10AM-11PM</p>
                </div>
              </div>
              <div className="flex items-center gap-3 text-gray-300">
                <div className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center">
                  <FontAwesomeIcon icon={faEnvelope} className="text-blue-500 text-sm" />
                </div>
                <div>
                  <p className="font-medium">hello@restaurant.com</p>
                  <p className="text-sm text-gray-400">24/7 Support</p>
                </div>
              </div>
            </div>
          </div>

          {/* Newsletter */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <span className="w-8 h-8 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full flex items-center justify-center">
                <FontAwesomeIcon icon={faEnvelope} className="text-sm" />
              </span>
              Stay Connected
            </h3>
            <p className="text-gray-300 text-sm">
              Subscribe to our newsletter for special offers and delicious updates!
            </p>
            
            <form onSubmit={handleNewsletterSubmit} className="space-y-3">
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200"
                />
              </div>
              <button
                type="submit"
                disabled={isSubscribed}
                className={`w-full py-3 px-4 rounded-lg font-medium transition-all duration-200 transform hover:scale-105 ${
                  isSubscribed 
                    ? 'bg-green-500 text-white' 
                    : 'bg-gradient-to-r from-red-500 to-orange-500 text-white hover:from-red-600 hover:to-orange-600'
                }`}
              >
                {isSubscribed ? '✓ Subscribed!' : 'Subscribe'}
              </button>
            </form>

            {/* Social Icons */}
            <div className="pt-4">
              <p className="text-gray-400 text-sm mb-3">Follow us on social media</p>
              <div className="flex gap-3">
                {[
                  { icon: faFacebookF, color: 'hover:bg-blue-600', href: '#' },
                  { icon: faTwitter, color: 'hover:bg-sky-500', href: '#' },
                  { icon: faInstagram, color: 'hover:bg-pink-600', href: '#' },
                  { icon: faLinkedinIn, color: 'hover:bg-blue-700', href: '#' }
                ].map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    className={`w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center text-white transition-all duration-200 transform hover:scale-110 ${social.color}`}
                  >
                    <FontAwesomeIcon icon={social.icon} className="text-sm" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-4">
              <p className="text-gray-400 text-sm">
                &copy; {new Date().getFullYear()} Delicious Moments. All rights reserved.
              </p>
            </div>
            <div className="flex items-center gap-6 text-sm text-gray-400">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <span>•</span>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <span>•</span>
              <a href="#" className="hover:text-white transition-colors">Cookies</a>
            </div>
          </div>
          
          {/* Made with love */}
          <div className="text-center mt-6 pt-6 border-t border-gray-800">
            <p className="text-gray-500 text-sm flex items-center justify-center gap-2">
              Made with <FontAwesomeIcon icon={faHeart} className="text-red-500 animate-pulse" /> for food lovers
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;