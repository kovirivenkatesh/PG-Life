import React, { useState } from "react";

const Navbar = ({ onOpenLogin, onOpenSignup }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      {/* Desktop Navbar */}
      <nav className="flex items-center">
        {/* Desktop Buttons */}
        <div className="hidden md:flex items-center space-x-6 animate-fade-in">
          <button
            onClick={onOpenSignup}
            className="flex items-center px-4 py-2 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white rounded-full hover:from-emerald-600 hover:to-emerald-700 transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-lg font-medium"
          >
            <i className="fa-solid fa-user-plus mr-2"></i> Signup
          </button>

          <button
            onClick={onOpenLogin}
            className="flex items-center px-4 py-2 bg-white border-2 border-emerald-500 text-emerald-600 rounded-full hover:bg-emerald-50 transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-lg font-medium"
          >
            <i className="fa-solid fa-right-to-bracket mr-2"></i> Login
          </button>
        </div>

        {/* Mobile Hamburger */}
        <div className="md:hidden">
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="text-gray-700 text-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded"
          >
            <i className="fa-solid fa-bars"></i>
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {/* Overlay */}
      <div
        onClick={() => setIsMenuOpen(false)}
        className={`fixed inset-0 bg-black/40 transition-opacity duration-300 ${isMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
      />

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-2/3 max-w-xs bg-white shadow-xl transform transition-transform duration-300 z-50 ${
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center px-6 py-4 border-b">
          <h2 className="text-lg font-semibold text-emerald-600">Menu</h2>
          <button
            onClick={() => setIsMenuOpen(false)}
            className="text-gray-600 text-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded"
          >
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>

        <div className="flex flex-col mt-4 space-y-4 px-6">
          <button
            onClick={() => {
              onOpenSignup();
              setIsMenuOpen(false);
            }}
            className="flex items-center justify-center px-4 py-2 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white rounded-full hover:from-emerald-600 hover:to-emerald-700 transition-all duration-300 font-medium"
          >
            <i className="fa-solid fa-user-plus mr-2"></i> Signup
          </button>

          <button
            onClick={() => {
              onOpenLogin();
              setIsMenuOpen(false);
            }}
            className="flex items-center justify-center px-4 py-2 bg-white border-2 border-emerald-500 text-emerald-600 rounded-full hover:bg-emerald-50 transition-all duration-300 font-medium"
          >
            <i className="fa-solid fa-right-to-bracket mr-2"></i> Login
          </button>
        </div>
      </div>

    </>
  );
};

export default Navbar;
