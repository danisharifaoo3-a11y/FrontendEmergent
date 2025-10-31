import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, User, Package, Sparkles, Home } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Button } from '@/components/ui/button';

const Navbar = () => {
  const location = useLocation();
  const { cartItems } = useCart();
  
  const isActive = (path) => location.pathname === path;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-gray-200">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2" data-testid="navbar-logo-link">
            <Sparkles className="w-6 h-6 text-pink-500" />
            <span className="text-xl font-bold bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
              StitchAla
            </span>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-6">
            <Link
              to="/"
              data-testid="nav-link-home"
              className={`flex items-center space-x-1 text-sm font-medium transition-colors hover:text-pink-500 ${
                isActive('/') ? 'text-pink-500' : 'text-gray-700'
              }`}
            >
              <Home className="w-4 h-4" />
              <span>Home</span>
            </Link>
            <Link
              to="/services"
              data-testid="nav-link-services"
              className={`text-sm font-medium transition-colors hover:text-pink-500 ${
                isActive('/services') ? 'text-pink-500' : 'text-gray-700'
              }`}
            >
              Services
            </Link>
            <Link
              to="/trends"
              data-testid="nav-link-trends"
              className={`text-sm font-medium transition-colors hover:text-pink-500 ${
                isActive('/trends') ? 'text-pink-500' : 'text-gray-700'
              }`}
            >
              Trends
            </Link>
            <Link to="/place-order" data-testid="nav-link-place-order">
              <Button className="bg-gradient-to-r from-pink-500 to-purple-600 text-white btn-hover">
                Place Order
              </Button>
            </Link>
          </div>

          {/* Right Side Icons */}
          <div className="flex items-center space-x-4">
            <Link
              to="/orders"
              data-testid="nav-link-orders"
              className="relative text-gray-700 hover:text-pink-500 transition-colors"
            >
              <Package className="w-5 h-5" />
            </Link>
            <Link
              to="/cart"
              data-testid="nav-link-cart"
              className="relative text-gray-700 hover:text-pink-500 transition-colors"
            >
              <ShoppingCart className="w-5 h-5" />
              {cartItems.length > 0 && (
                <span data-testid="cart-count-badge" className="absolute -top-2 -right-2 bg-pink-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cartItems.length}
                </span>
              )}
            </Link>
            <Link
              to="/profile"
              data-testid="nav-link-profile"
              className="text-gray-700 hover:text-pink-500 transition-colors"
            >
              <User className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
