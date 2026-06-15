import React, { useState, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { token, user, logout } from "./Config";
import { getCategories } from "../../services/categoryApi";

const Header = () => {
  const navigate = useNavigate();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [categories, setCategories] = useState([]);

  const isLoggedIn = !!token();
  const currentUser = user();

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const response = await getCategories();
      setCategories(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <>
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-sm shadow-sm font-dm-sans">
        <div className="container max-w-[1440px] mx-auto flex items-center justify-between px-4 py-4">
          <Link to="/" className="text-xl font-bold">
            Blogify
          </Link>

          {/* Desktop Categories */}
          <nav className="hidden md:flex space-x-6">
            {categories.map((category) => (
              <NavLink
                key={category._id}
                to={`/category/${category.slug}`}
                className="text-gray-900 hover:text-gray-600"
              >
                {category.name}
              </NavLink>
            ))}
          </nav>

          {/* Desktop Auth */}
          <div className="hidden md:flex space-x-4">
            {isLoggedIn ? (
              <>
                <Link
                  to="/profile"
                  className="px-4 py-2 border border-primary-color text-primary-color rounded-md hover:bg-primary-color hover:text-white transition"
                >
                  {currentUser?.name}
                </Link>

                <button
                  onClick={handleLogout}
                  className="px-4 py-2 border border-red-500 text-red-500 rounded-md hover:bg-red-500 hover:text-white transition"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="px-4 py-2 border border-primary-color text-primary-color rounded-md hover:bg-primary-color hover:text-white transition"
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  className="px-4 py-2 bg-primary-color hover:bg-secondary-color text-white rounded-md transition"
                >
                  Register
                </Link>
              </>
            )}
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={toggleMobileMenu}
            className="md:hidden p-2 text-gray-700 focus:outline-none"
          >
            {isMobileMenuOpen ? (
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <div
        className={`md:hidden fixed inset-0 z-[60] transform ${
          isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        } transition-transform duration-300 ease-in-out`}
      >
        {/* Overlay */}
        <div
          className="absolute inset-0 bg-black/40"
          onClick={toggleMobileMenu}
        ></div>

        {/* Sidebar */}
        <div className="fixed inset-y-0 left-0 w-72 bg-white shadow-lg px-6 py-6 overflow-y-auto">
          <div className="flex items-center justify-between mb-8">
            <Link
              to="/"
              className="text-xl font-bold"
              onClick={toggleMobileMenu}
            >
              Blogify
            </Link>

            <button
              className="p-2 text-gray-700"
              onClick={toggleMobileMenu}
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          {/* Mobile Categories */}
          <nav className="space-y-3">
            {categories.map((category) => (
              <NavLink
                key={category._id}
                to={`/category/${category.slug}`}
                className="block py-2 text-gray-900 hover:text-primary-color"
                onClick={toggleMobileMenu}
              >
                {category.name}
              </NavLink>
            ))}
          </nav>

          {/* Mobile Auth */}
          <div className="mt-8 space-y-4">
            {isLoggedIn ? (
              <>
                <Link
                  to="/profile"
                  onClick={toggleMobileMenu}
                  className="block w-full text-center px-4 py-2 border border-primary-color text-primary-color rounded-md"
                >
                  {currentUser?.name}
                </Link>

                <button
                  onClick={() => {
                    handleLogout();
                    toggleMobileMenu();
                  }}
                  className="block w-full px-4 py-2 border border-red-500 text-red-500 rounded-md"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={toggleMobileMenu}
                  className="block w-full px-4 py-2 text-center border border-primary-color text-primary-color rounded-md"
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  onClick={toggleMobileMenu}
                  className="block w-full px-4 py-2 text-center bg-primary-color text-white rounded-md"
                >
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;