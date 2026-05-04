import React, { useState } from 'react';
import { Menu, X, Phone, ChevronDown, User } from 'lucide-react';
import image8 from "../assets/shef-site-logo 1.png"

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Menu', href: '#', active: true },
    { name: 'Delivery', href: '#' },
    { name: 'FAQ', href: '#' },
    { name: 'Contacts', href: '#' },
  ];

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          <div className="flex-shrink-0 h-[40px] flex items-center gap-2">
           <img style={{height:"40px"}} src={image8}/>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`font-['Montserrat'] font-medium text-[16px] transition-colors ${
                  link.active ? 'text-[#B0CC0D] border-b-2 border-[#B0CC0D]' : 'text-gray-600 hover:text-[#B0CC0D]'
                }`}
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center space-x-6">
            <div className="font-['Montserrat'] font-bold text-[16px] flex items-center gap-2 text-gray-800 font-semibold">
              <Phone size={18} className="fill-current" />
              <span>591 902 883</span>
            </div>
            
            <button className="font-['Montserrat'] text-[16px] flex items-center gap-1 text-sm font-bold text-gray-700">
              EN <ChevronDown size={16} />
            </button>

            <button className="font-['Montserrat'] text-[16px] flex items-center gap-2 bg-[#FFA800] hover:bg-[#FFA800] text-white px-6 py-2 rounded-full font-bold transition-all shadow-md">
              <div className="bg-white/20 p-1 rounded-full">
                <User size={18} />
              </div>
              SIGN IN
            </button>
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-600 hover:text-gray-900 focus:outline-none"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      <div className={`md:hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}>
        <div className="px-4 pt-2 pb-6 space-y-1 bg-gray-50 border-t">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="block px-3 py-3 text-base font-medium text-gray-700 hover:bg-white hover:text-[#B0CC0D]"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-4 border-t border-gray-200">
            <div className="flex items-center px-3 py-3 text-gray-800 font-semibold">
              <Phone size={18} className="mr-2" /> 591 902 883
            </div>
            <button className="w-full mt-2 flex justify-center items-center gap-2 bg-[#FFA800] text-white px-6 py-3 rounded-xl font-bold">
              SIGN IN
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;