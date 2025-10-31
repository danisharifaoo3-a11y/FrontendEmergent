import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-gray-50 to-pink-50 border-t border-gray-200 mt-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Sparkles className="w-6 h-6 text-pink-500" />
              <span className="text-xl font-bold bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
                StitchAla
              </span>
            </div>
            <p className="text-sm text-gray-600">
              Modernizing traditional tailoring through digital innovation. Connect with skilled tailors worldwide.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/services" className="text-sm text-gray-600 hover:text-pink-500 transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/trends" className="text-sm text-gray-600 hover:text-pink-500 transition-colors">
                  Trends
                </Link>
              </li>
              <li>
                <Link to="/place-order" className="text-sm text-gray-600 hover:text-pink-500 transition-colors">
                  Place Order
                </Link>
              </li>
              <li>
                <Link to="/orders" className="text-sm text-gray-600 hover:text-pink-500 transition-colors">
                  Track Orders
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Services</h3>
            <ul className="space-y-2">
              <li className="text-sm text-gray-600">Bridal Stitching</li>
              <li className="text-sm text-gray-600">Festive Wear</li>
              <li className="text-sm text-gray-600">Modern Fashion</li>
              <li className="text-sm text-gray-600">Express Service</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-center space-x-2 text-sm text-gray-600">
                <Mail className="w-4 h-4" />
                <span>support@stitchala.com</span>
              </li>
              <li className="flex items-center space-x-2 text-sm text-gray-600">
                <Phone className="w-4 h-4" />
                <span>+92 XXX XXXXXXX</span>
              </li>
              <li className="flex items-center space-x-2 text-sm text-gray-600">
                <MapPin className="w-4 h-4" />
                <span>Pakistan</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-200 mt-8 pt-8 text-center">
          <p className="text-sm text-gray-600">
            © 2025 StitchAla. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
