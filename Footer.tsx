import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-50 border-t border-gray-200">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 py-12">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-serif font-bold text-primary-600">
              LuxeSkin
            </h3>
            <p className="text-gray-600 text-sm">
              Discover premium skincare products tailored to your unique beauty needs. 
              Science-backed formulas for radiant, healthy skin.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-primary-600 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary-600 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary-600 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Shop</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/shop" className="text-gray-600 hover:text-primary-600 text-sm transition-colors">
                  All Products
                </Link>
              </li>
              <li>
                <Link to="/shop?concerns=ACNE" className="text-gray-600 hover:text-primary-600 text-sm transition-colors">
                  Acne Care
                </Link>
              </li>
              <li>
                <Link to="/shop?concerns=AGING" className="text-gray-600 hover:text-primary-600 text-sm transition-colors">
                  Anti-Aging
                </Link>
              </li>
              <li>
                <Link to="/shop?concerns=DRYNESS" className="text-gray-600 hover:text-primary-600 text-sm transition-colors">
                  Hydration
                </Link>
              </li>
              <li>
                <Link to="/collections" className="text-gray-600 hover:text-primary-600 text-sm transition-colors">
                  Collections
                </Link>
              </li>
            </ul>
          </div>

          {/* Help */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Help</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/policies/shipping" className="text-gray-600 hover:text-primary-600 text-sm transition-colors">
                  Shipping & Delivery
                </Link>
              </li>
              <li>
                <Link to="/policies/returns" className="text-gray-600 hover:text-primary-600 text-sm transition-colors">
                  Returns & Exchanges
                </Link>
              </li>
              <li>
                <Link to="/policies/privacy" className="text-gray-600 hover:text-primary-600 text-sm transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/policies/terms" className="text-gray-600 hover:text-primary-600 text-sm transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-600 hover:text-primary-600 text-sm transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Contact</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-gray-400" />
                <span className="text-gray-600 text-sm">support@luxeskin.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-gray-400" />
                <span className="text-gray-600 text-sm">1-800-LUXESKIN</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="h-4 w-4 text-gray-400" />
                <span className="text-gray-600 text-sm">
                  123 Beauty Lane<br />
                  Los Angeles, CA 90001
                </span>
              </div>
            </div>
            
            {/* Newsletter */}
            <div className="mt-6">
              <h5 className="font-medium text-gray-900 mb-2">Subscribe to our newsletter</h5>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm"
                />
                <button className="bg-primary-600 text-white px-4 py-2 rounded-r-lg hover:bg-primary-700 transition-colors text-sm">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-200 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-500 text-sm">
              © {currentYear} LuxeSkin. All rights reserved.
            </p>
            <div className="flex items-center space-x-6 mt-4 md:mt-0">
              <img src="/api/placeholder/40/24" alt="Secure Payment" className="h-6" />
              <img src="/api/placeholder/40/24" alt="SSL Certificate" className="h-6" />
              <img src="/api/placeholder/40/24" alt="Organic" className="h-6" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
