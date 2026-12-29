import React, { useState } from 'react';
import { Search, User, Menu, X } from 'lucide-react';
import logo from '../assets/logo.png';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="max-w-7xl mx-auto px-6 py-5 relative">
      <div className="flex items-center justify-between">
        {/* Dwello Logo */}
        <a href="#home" className="flex items-center gap-1.5 text-2xl font-extrabold tracking-tight text-[#2B1B12]">
          <img src={logo} alt="Dwello Logo" className="w-15 h-9" />
          
        </a>
        

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-10 font-semibold text-[15px] text-[#2B1B12]">
          <a href="#home" className="hover:opacity-70 transition">Home</a>
          <a href="#service" className="hover:opacity-70 transition">Service</a>
          <a href="#agents" className="hover:opacity-70 transition">Agents</a>
          <a href="#contact" className="hover:opacity-70 transition">Contact</a>
        </nav>

        {/* Right Actions */}
        <div className="hidden md:flex items-center gap-5 text-[#2B1B12]">
          <button aria-label="Search" className="hover:opacity-70 transition cursor-pointer">
            <Search className="w-5 h-5" />
          </button>
          <button aria-label="Profile" className="hover:opacity-70 transition cursor-pointer">
            <User className="w-5 h-5" />
          </button>
          <button className="bg-[#2B1B12] text-white px-7 py-2.5 rounded-lg text-sm font-semibold hover:bg-[#452e20] transition cursor-pointer">
            Sign up
          </button>
        </div>

        {/* Mobile Menu Toggle Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle Menu"
          className="md:hidden text-[#2B1B12] p-1 cursor-pointer"
        >
          {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="md:hidden mt-4 bg-[#FBF5F1] rounded-xl p-5 shadow-md flex flex-col gap-4 font-semibold text-[#2B1B12]">
          <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="#service" onClick={() => setMenuOpen(false)}>Service</a>
          <a href="#agents" onClick={() => setMenuOpen(false)}>Agents</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
          <hr className="border-[#DDC7BB]" />
          <div className="flex items-center justify-between pt-1">
            <div className="flex items-center gap-4">
              <Search className="w-5 h-5" />
              <User className="w-5 h-5" />
            </div>
            <button className="bg-[#2B1B12] text-white px-6 py-2 rounded-lg text-sm font-semibold">
              Sign up
            </button>
          </div>
        </div>
      )}
    </header>
  );
}