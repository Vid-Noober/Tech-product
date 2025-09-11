import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CircleUserRound, ShoppingCart, Menu, X } from "lucide-react";
import logo from "../Image/Screenshot 2025-09-05 210750.png";
import { useDispatch, useSelector } from 'react-redux';
import { setSearchTerm } from '../../features/product/ProductSlice';

const NavBar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dispatch = useDispatch();
  const SearchTerm = useSelector((state) => state.products.searchTerm);

  const handleUse = () => {
    setIsOpen(!isOpen);
  };

  return (
    <header className="bg-white w-full">
      {/* Top Section with Full Width Shadow */}
      <div className="w-full shadow-md">
        <div className="container mx-auto flex justify-between items-center px-5 md:px-2 py-4 relative">
          {/* Left Links (Desktop Only) */}
          <ul className="hidden md:flex gap-4">
            <li><Link to="/" className="hover:text-blue-500">Home</Link></li>
            <li><Link to="/" className="hover:text-blue-500">About</Link></li>
            <li><Link to="/" className="hover:text-blue-500">FAQS</Link></li>
            <li><Link to="/" className="hover:text-blue-500">Contact</Link></li>
          </ul>

          {/* Hamburger Menu (Mobile Only) */}
          <button
            className="md:hidden text-gray-700"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={30} /> : <Menu size={30} />}
          </button>

          {/* User Menu */}
          <div className="relative hidden md:block">
            <CircleUserRound
              size={40}
              className="bg-gray-200 p-2 text-black rounded cursor-pointer"
              onClick={handleUse}
            />
            {isOpen && (
              <ul className="absolute right-0 top-12 z-10 bg-white shadow-md p-4 rounded flex flex-col gap-2">
                <li><Link to="/" className="hover:text-blue-500">Sign up</Link></li>
                <li><Link to="/" className="hover:text-blue-500">My Account</Link></li>
              </ul>
            )}
          </div>
        </div>

        {/* Mobile Dropdown */}
        {mobileOpen && (
          <div className="md:hidden bg-white shadow-md p-4 space-y-2">
            <Link to="/" className="block py-2 hover:text-blue-500">Home</Link>
            <Link to="/" className="block py-2 hover:text-blue-500">About</Link>
            <Link to="/" className="block py-2 hover:text-blue-500">FAQS</Link>
            <Link to="/" className="block py-2 hover:text-blue-500">Contact</Link>
            <Link to="/" className="block py-2 hover:text-blue-500">Sign up</Link>
            <Link to="/" className="block py-2 hover:text-blue-500">My Account</Link>
          </div>
        )}
      </div>

      {/* Logo Section with Full Width Shadow */}
      <div className="w-full shadow-md">
        <nav className="flex justify-between items-center container mx-auto md:py-6 py-8 px-2">
          <div className="flex items-center">
            <Link to={"/"}>
              <img src={logo} alt="Logo" className="h-10 w-auto" />
            </Link>
          </div>

          {/* Search (hidden on mobile) */}
          <form className="w-1/2 hidden sm:block">
            <input
              type="text"
              placeholder="Search"
              className="rounded-3xl border border-zinc-200 focus:outline-none py-3 px-3 w-full"
              value={SearchTerm}
              onChange={(e) => dispatch(setSearchTerm(e.target.value))}
            />
          </form>

          {/* Cart */}
          <Link>
            <ShoppingCart
              size={40}
              className="bg-gray-200 p-2 text-black rounded cursor-pointer"
            />
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default NavBar;
