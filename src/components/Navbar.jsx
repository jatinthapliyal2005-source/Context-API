import React, { useContext } from "react";
import { MyShop } from "../Context/Mywebsite";

const Navbar = () => {
    let{setIsCartOpen}=useContext(MyShop)
  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex items-center justify-between">

        {/* Logo */}
        <div
          onClick={() => setIsCartOpen(true)}
          className="text-2xl font-bold text-gray-900 cursor-pointer"
        >
          Shop<span className="text-gray-500">Hub</span>
        </div>

        {/* Navigation */}
        <div className="flex items-center gap-2 md:gap-6">

          <button
            onClick={() => setIsCartOpen(true)}
            className="px-4 py-2 rounded-lg font-medium text-gray-700 hover:bg-gray-100 hover:text-black transition"
          >
            Home
          </button>

          <button
            onClick={() => setIsCartOpen(false)}
            className="px-4 py-2 rounded-lg font-medium text-gray-700 hover:bg-gray-100 hover:text-black transition"
          >
            Cart
          </button>

        </div>

        {/* Login */}
        <button
          className="bg-black text-white px-4 py-2 rounded-lg font-medium hover:bg-gray-800 transition"
        >
          Login
        </button>

      </div>

    </nav>
  );
};

export default Navbar;