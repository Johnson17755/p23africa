"use client";

import { useState } from "react";
import { Menu, X, Linkedin, Facebook, Instagram, Youtube } from "lucide-react";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="bg-[#2d5a4a] text-white">
      {/* Desktop Navigation */}
      <div className="hidden lg:flex items-center justify-between px-8 py-4">
        {/* Logo */}
        <div className="flex items-center">
          <div className="text-3xl font-bold">
            P23
            <div className="flex items-center gap-2">
              <div className="w-6 h-0.5 bg-white"></div>
              <div className="text-[8px] tracking-wider">AFRICA</div>
            </div>
          </div>
        </div>

        {/* Navigation Links */}
        <div className="flex items-center space-x-8">
          <a href="#" className="hover:text-gray-300 transition-colors">
            Who We Are
          </a>
          <a href="#" className="hover:text-gray-300 transition-colors">
            What We Do
          </a>
          <a href="#" className="hover:text-gray-300 transition-colors">
            Our Events
          </a>
          <a href="#" className="hover:text-gray-300 transition-colors">
            Resource Hub
          </a>
          <a href="#" className="hover:text-gray-300 transition-colors">
            Let's Collaborate
          </a>
        </div>

        {/* Subscribe Button and Social Icons */}
        <div className="flex items-center space-x-4">
          <button className="border border-white px-6 py-2 rounded hover:bg-white hover:text-[#2d5a4a] transition-colors">
            Subscribe
          </button>
          <div className="flex items-center space-x-3">
            <Linkedin className="w-5 h-5 hover:text-gray-300 cursor-pointer" />
            <Facebook className="w-5 h-5 hover:text-gray-300 cursor-pointer" />
            <Instagram className="w-5 h-5 hover:text-gray-300 cursor-pointer" />
            <Youtube className="w-5 h-5 hover:text-gray-300 cursor-pointer" />
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className="lg:hidden">
        <div className="flex items-center justify-between px-4 py-4">
          {/* Logo */}
          <div className="flex items-center">
            <div className="text-2xl font-bold">
              P23
              <div className="w-8 h-0.5 bg-white mt-1"></div>
              <div className="text-xs tracking-wider mt-1">AFRICA</div>
            </div>
          </div>

          {/* Hamburger Menu */}
          <button onClick={toggleMenu} className="p-2">
            {isMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="px-4 py-4 border-t border-gray-600">
            <div className="flex flex-col space-y-4">
              <a href="#" className="hover:text-gray-300 transition-colors">
                Who We Are
              </a>
              <a href="#" className="hover:text-gray-300 transition-colors">
                What We Do
              </a>
              <a href="#" className="hover:text-gray-300 transition-colors">
                Our Events
              </a>
              <a href="#" className="hover:text-gray-300 transition-colors">
                Resource Hub
              </a>
              <a href="#" className="hover:text-gray-300 transition-colors">
                Let's Collaborate
              </a>
              <button className="border border-white px-6 py-2 rounded hover:bg-white hover:text-[#2d5a4a] transition-colors w-fit">
                Subscribe
              </button>
              <div className="flex items-center space-x-3 pt-2">
                <Linkedin className="w-5 h-5 hover:text-gray-300 cursor-pointer" />
                <Facebook className="w-5 h-5 hover:text-gray-300 cursor-pointer" />
                <Instagram className="w-5 h-5 hover:text-gray-300 cursor-pointer" />
                <Youtube className="w-5 h-5 hover:text-gray-300 cursor-pointer" />
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
