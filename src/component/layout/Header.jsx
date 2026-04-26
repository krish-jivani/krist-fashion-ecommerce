import React, { useState, useRef, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  FaShoppingCart,
  FaUser,
  FaSearch,
  FaBars,
  FaTimes,
  FaHeart,
  FaCog,
} from "react-icons/fa";
import { useSelector } from "react-redux";
import logo from "../../assets/logo.png";

const Header = () => {
  const navigate = useNavigate();
  const cartItemsCount = useSelector((state) => state.cart.totalQuantity);
  const wishListItemCount = useSelector((state) => state.wishList.items.length);
  const { user, isAuthenticated } = useSelector((state) => state.auth || {});
  const isAdmin = isAuthenticated && user?.role === "admin";

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const searchRef = useRef(null);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/product?search=${searchQuery}`);
      setIsSearchOpen(false);
      setSearchQuery("");
    }
  };

  // Close search when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setIsSearchOpen(false);
      }
    };

    if (isSearchOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      return () => {
        document.removeEventListener("mousedown", handleClickOutside);
      };
    }
  }, [isSearchOpen]);

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <img
              src={logo}
              alt="Krist Fashion"
              className="h-10 w-22 object-contain group-hover:scale-110 transition-transform duration-300"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `font-medium transition-all duration-300 ${
                  isActive
                    ? "text-indigo-600 font-bold"
                    : "text-gray-700 hover:text-indigo-600"
                }`
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/product"
              className={({ isActive }) =>
                `font-medium transition-all duration-300 ${
                  isActive
                    ? "text-indigo-600 font-bold"
                    : "text-gray-700 hover:text-indigo-600"
                }`
              }
            >
              Shop
            </NavLink>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                `font-medium transition-all duration-300 ${
                  isActive
                    ? "text-indigo-600 font-bold"
                    : "text-gray-700 hover:text-indigo-600"
                }`
              }
            >
              About
            </NavLink>
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `font-medium transition-all duration-300 ${
                  isActive
                    ? "text-indigo-600 font-bold"
                    : "text-gray-700 hover:text-indigo-600"
                }`
              }
            >
              Contact
            </NavLink>
            {isAdmin && (
              <NavLink
                to="/admin"
                className={({ isActive }) =>
                  `font-medium transition-all duration-300 flex items-center gap-1 px-3 py-1 rounded-lg ${
                    isActive
                      ? "bg-linear-to-r from-indigo-600 to-purple-600 text-white font-bold"
                      : "text-gray-700 hover:bg-gray-100"
                  }`
                }
              >
                <FaCog size={16} /> Admin
              </NavLink>
            )}
          </nav>

          {/* Desktop Icons */}
          <div className="hidden md:flex items-center gap-4">
            <button
              className="p-2 hover:bg-gray-100 rounded-full transition-all duration-300"
              onClick={() => setIsSearchOpen(!isSearchOpen)}
            >
              <FaSearch
                className="text-gray-700 hover:text-indigo-600 transition-colors"
                size={20}
              />
            </button>

            <Link
              to="/wishList"
              className="relative hover:text-gray-600 transition-colors p-2"
              title="Wishlist"
            >
              <FaHeart size={20} />
              {wishListItemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-pink-500 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  {wishListItemCount}
                </span>
              )}
            </Link>

            <Link
              to="/profile"
              className="p-2 hover:bg-gray-100 rounded-full transition-all duration-300"
              title="Profile"
            >
              <FaUser
                className="text-gray-700 hover:text-indigo-600 transition-colors"
                size={20}
              />
            </Link>

            <Link
              to="/cart"
              className="relative p-2 hover:bg-gray-100 rounded-full transition-all duration-300 group"
            >
              <FaShoppingCart
                className="text-gray-700 group-hover:text-indigo-600 transition-colors"
                size={22}
              />
              {cartItemsCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-linear-to-r from-indigo-600 to-purple-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold shadow-lg animate-pulse">
                  {cartItemsCount}
                </span>
              )}
            </Link>
          </div>

          {/* Mobile Icons */}
          <div className="md:hidden flex items-center gap-3">
            <Link to="/cart" className="relative p-2">
              <FaShoppingCart size={20} className="text-gray-700" />
              {cartItemsCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-linear-to-r from-indigo-600 to-purple-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                  {cartItemsCount}
                </span>
              )}
            </Link>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              {isMobileMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
            </button>
          </div>
        </div>

        {/* Search Bar */}
        {isSearchOpen && (
          <form
            onSubmit={handleSearch}
            className="mt-4 animate-fade-in"
            ref={searchRef}
          >
            <div className="flex flex-col sm:flex-row gap-2">
              <div className="relative flex-1">
                <FaSearch
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"
                  size={16}
                />
                <input
                  type="text"
                  placeholder="Search for products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-indigo-500 transition"
                  autoFocus
                />
              </div>
              <button
                type="submit"
                className="w-full sm:w-auto bg-linear-to-r from-indigo-600 to-purple-600 text-white px-8 py-3 rounded-lg hover:from-indigo-700 hover:to-purple-700 font-semibold transition-all shadow-md hover:shadow-lg"
              >
                Search
              </button>
            </div>
          </form>
        )}

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 border-t border-gray-100 pt-4 animate-fade-in">
            <div className="flex flex-col gap-4">
              <NavLink
                to="/"
                className={({ isActive }) =>
                  `py-2 px-4 rounded-lg font-medium transition-all ${
                    isActive
                      ? "bg-linear-to-r from-indigo-600 to-purple-600 text-white"
                      : "text-gray-700 hover:bg-gray-100"
                  }`
                }
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Home
              </NavLink>
              <NavLink
                to="/product"
                className={({ isActive }) =>
                  `py-2 px-4 rounded-lg font-medium transition-all ${
                    isActive
                      ? "bg-linear-to-r from-indigo-600 to-purple-600 text-white"
                      : "text-gray-700 hover:bg-gray-100"
                  }`
                }
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Shop
              </NavLink>
              <NavLink
                to="/about"
                className={({ isActive }) =>
                  `py-2 px-4 rounded-lg font-medium transition-all ${
                    isActive
                      ? "bg-linear-to-r from-indigo-600 to-purple-600 text-white"
                      : "text-gray-700 hover:bg-gray-100"
                  }`
                }
                onClick={() => setIsMobileMenuOpen(false)}
              >
                About
              </NavLink>
              <NavLink
                to="/contact"
                className={({ isActive }) =>
                  `py-2 px-4 rounded-lg font-medium transition-all ${
                    isActive
                      ? "bg-linear-to-r from-indigo-600 to-purple-600 text-white"
                      : "text-gray-700 hover:bg-gray-100"
                  }`
                }
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Contact
              </NavLink>
              {isAdmin && (
                <NavLink
                  to="/admin"
                  className={({ isActive }) =>
                    `py-2 px-4 rounded-lg font-medium transition-all flex items-center gap-2 ${
                      isActive
                        ? "bg-linear-to-r from-indigo-600 to-purple-600 text-white"
                        : "text-gray-700 hover:bg-gray-100"
                    }`
                  }
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <FaCog size={16} /> Admin Panel
                </NavLink>
              )}
              <div className="border-t border-gray-100 pt-4 mt-2 flex gap-4 justify-center">
                <Link
                  to="/wishList"
                  className="p-3 hover:bg-gray-100 rounded-full transition-colors relative group"
                >
                  <FaHeart className="text-gray-700" size={20} />
                  {wishListItemCount > 0 && (
                    <span className="absolute top-2 right-2 bg-pink-500 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center font-bold text-10">
                      {wishListItemCount}
                    </span>
                  )}
                </Link>
                <Link
                  to="/profile"
                  className="p-3 hover:bg-gray-100 rounded-full transition-colors"
                  title="Profile"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <FaUser className="text-gray-700" size={20} />
                </Link>
              </div>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};
export default Header;
