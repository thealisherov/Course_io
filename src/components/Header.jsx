import React, { useState } from "react";
import { FiShoppingCart, FiMenu, FiX } from "react-icons/fi";
import { NavLink } from "react-router-dom";

const Header = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="w-full bg-white shadow-sm border-b sticky top-0 z-50">
      <div className="h-[70px] flex items-center justify-between px-6 md:px-10">

        {/* Logo */}
        <div className="text-2xl font-bold text-blue-700 tracking-wide">
          DeviceMarket
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8 text-[17px] font-medium">
          <NavLink
            to="/home"
            className={({ isActive }) =>
              `transition hover:text-blue-600 ${
                isActive ? "text-blue-700 font-semibold" : "text-gray-700"
              }`
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/products"
            className={({ isActive }) =>
              `transition hover:text-blue-600 ${
                isActive ? "text-blue-700 font-semibold" : "text-gray-700"
              }`
            }
          >
            Products
          </NavLink>

          <a
            href="#about"
            className="transition hover:text-blue-600 text-gray-700"
          >
            About Us
          </a>
        </div>

        {/* Right Buttons */}
        <div className="hidden md:flex gap-3 items-center">
          <button
          className="p-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition shadow-sm flex items-center justify-center">
       <NavLink to="/cart" >
     <FiShoppingCart size={22} />
       </NavLink>
          </button>

          <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition shadow-sm">
            Light
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 text-gray-700"
          onClick={() => setOpen(!open)}
        >
          {open ? <FiX size={28} /> : <FiMenu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-white px-6 pb-4 flex flex-col gap-4 text-lg shadow-sm animate-slideDown">
          <NavLink
            to="/home"
            onClick={() => setOpen(false)}
            className="text-gray-700 hover:text-blue-700"
          >
            Home
          </NavLink>

          <NavLink
            to="/products"
            onClick={() => setOpen(false)}
            className="text-gray-700 hover:text-blue-700"
          >
            Products
          </NavLink>

          <a
            href="#about"
            onClick={() => setOpen(false)}
            className="text-gray-700 hover:text-blue-700"
          >
            About Us
          </a>

          <div className="flex gap-3 mt-2">
            <button className="p-2 bg-blue-600 text-white rounded-xl flex items-center justify-center w-full">
              <FiShoppingCart size={22} />
            </button>

            <button className="p-2 bg-gray-100 text-gray-700 rounded-xl w-full">
              Light
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Header;
