import React from 'react';
// import { Send, Instagram, Facebook, Send as Telegram, MapPin, Phone, Mail } from 'lucide-react';
import image7 from "../assets/Component 6.png"
import vector from "../assets/Vector.png"
import image9 from "../assets/shef-site-logo 2.png"

const Footer = () => {
  return (
    <footer className="font-['Montserrat']">
      {/* 1. Contact Form Section */}
      <div className="max-w-7xl mx-auto px-4 py-20 flex flex-col lg:flex-row items-center gap-10 overflow-hidden">
        {/* Left: Decorative Tomatoes */}
        <div className="w-full lg:w-1/2 relative flex justify-center lg:justify-start">
          <div className="absolute w-64 h-64 border border-gray-100 rounded-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></div>
          <img 
            src={image7} 
            alt="Fresh Tomatoes" 
            className="relative z-10 w-full max-w-md drop-shadow-2xl"
          />
        </div>

        {/* Right: Form Content */}
        <div className="w-full lg:w-1/2 space-y-8">
          <div className="relative">
             {/* Floating Basil Leaf */}
            <img 
              src="https://pngimg.com/uploads/basil/basil_PNG15.png" 
              className="absolute -top-12 right-0 w-16 md:w-24 rotate-12" 
              alt="basil" 
            />
            <h2 className="text-5xl md:text-6xl font-black uppercase text-[#B0CC0D] leading-none mb-4">
              Let's get <br/> in touch
            </h2>
            <p className="text-gray-600 font-medium max-w-md">
              Make orders, take part in promotions, recommend us to friends or connect
            </p>
          </div>

          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input 
                type="text" 
                placeholder="Your name" 
                className="bg-gray-100 border-none rounded-full py-4 px-6 focus:ring-2 focus:ring-[#B0CC0D] outline-none placeholder:text-gray-400"
              />
              <input 
                type="text" 
                placeholder="Your phone number" 
                className="bg-gray-100 border-none rounded-full py-4 px-6 focus:ring-2 focus:ring-[#B0CC0D] outline-none placeholder:text-gray-400"
              />
            </div>
            <input 
              type="email" 
              placeholder="Your E-mail" 
              className="w-full bg-gray-100 border-none rounded-full py-4 px-6 focus:ring-2 focus:ring-[#B0CC0D] outline-none placeholder:text-gray-400"
            />
            
            <div className="flex gap-3 pt-2">
              <button className="flex-1 bg-[#FFA800] hover:bg-orange-500 text-white font-black uppercase py-4 rounded-full shadow-lg transition-all active:scale-95">
                Make your choice
              </button>
              <button className="bg-[#B0CC0D] hover:bg-[#B0CC0D] text-white p-4 rounded-full shadow-lg transition-all active:scale-95">
                <img src={vector}/>
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* 2. Main Footer (Green Block) */}
      <div className="bg-[#B0CC0D] text-white pt-16 pb-8 relative overflow-hidden">
        {/* Decorative Plate Overlay */}
        <div className="absolute -bottom-10 -right-20 hidden lg:block">
           <img 
            src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=400" 
            alt="Footer Salad" 
            className="w-80 h-80 rounded-full border-[15px] border-white/20 object-cover"
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 relative z-10">
          {/* Logo & Socials */}
          <div className="space-y-8">
            <div className="flex items-center gap-2">
              <img src={image9}/>
            </div>
            
            <div className="flex gap-6">
              <img src={vector}/>
                <img src={vector}/>
                <img src={vector}/>


            </div>
          </div>

          {/* Nav Links */}
          <div className="grid grid-cols-2 gap-4 text-sm font-medium">
            <div className="space-y-4">
              <a href="#" className="block hover:opacity-70">Menu</a>
              <a href="#" className="block hover:opacity-70">Delivery</a>
              <a href="#" className="block hover:opacity-70">FAQ</a>
              <a href="#" className="block hover:opacity-70">Contacts</a>
            </div>
            <div className="space-y-4 opacity-80">
              <a href="#" className="block hover:opacity-70">Privacy Policy</a>
              <a href="#" className="block hover:opacity-70">Terms and Conditions</a>
            </div>
          </div>

          {/* Contact Details */}
          <div className="space-y-4 text-sm">
            <div className="flex items-start gap-3">
              {/* <MapPin size={18} className="mt-0.5" /> */}
              <span>Tbilisi, Georgia</span>
            </div>
            <div className="flex items-start gap-3">
              {/* <Phone size={18} className="mt-0.5" /> */}
              <span>591902883 (9:00 - 18:00)</span>
            </div>
            <div className="flex items-start gap-3">
              {/* <Mail size={18} className="mt-0.5" /> */}
              <span className="break-all">info@chef-kitchen.com</span>
            </div>
          </div>

          {/* Legal Info */}
          <div className="text-[11px] opacity-70 space-y-2 lg:text-right">
            <p>Individual entrepreneur Nikita Mosin</p>
            <p>Identification Number: 302252210</p>
          </div>
        </div>

        {/* Copyright */}
        <div className="max-w-7xl mx-auto px-4 mt-16 pt-8 border-t border-white/20">
          <p className="text-xs opacity-60">Chef Kitchen 2023</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;