import React from 'react';
import { Search, MapPin } from 'lucide-react';

const DeliverySection = () => {
  // Mock data for markers seen in your screenshot (City Mall, East Point, etc.)
  const deliveryPoints = [
    { id: 1, name: 'Vake Area', top: '65%', left: '20%', color: 'bg-blue-500' },
    { id: 2, name: 'City Mall', top: '45%', left: '15%', color: 'bg-blue-600' },
    { id: 3, name: 'Dezerter Bazaar', top: '40%', left: '38%', color: 'bg-blue-500' },
    { id: 4, name: 'Hualing Tbilisi', top: '55%', left: '72%', color: 'bg-pink-500' },
    { id: 5, name: 'East Point', top: '80%', left: '82%', color: 'bg-blue-600' },
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 py-16 font-sans">
      <h2 className="font-['Montserrat'] text-3xl font-black mb-8 uppercase tracking-tight text-gray-900">
        Delivery Areas
      </h2>

      {/* Address Search Bar */}
      <div className="relative mb-8">
        <input
          type="text"
          placeholder="Enter your address"
          className="font-['Montserrat'] w-full bg-[#f3f4f6] border-none rounded-full py-4 px-8 text-gray-700 focus:ring-2 focus:ring-[#B0CC0D] transition-all outline-none placeholder:text-gray-400 font-medium"
        />
        <div className="absolute right-6 top-1/2 -translate-y-1/2 text-[#B0CC0D]">
          <Search size={22} strokeWidth={3} />
        </div>
      </div>

      {/* The Map Container */}
      <div className="font-['Montserrat'] relative w-full h-[500px] rounded-[40px] overflow-hidden shadow-inner bg-slate-200 border border-gray-100">
        
        {/* 1. The Map Background Image */}
        <img 
          src="https://www.google.com/maps/vt/pb=!1m4!1m3!1i13!2i4955!3i3147!2m3!1e0!2sm!3i605051032!3m8!2sen!3sUS!5e1105!12m4!1e68!2m2!1sset!2sRoadmap!4e0!5m1!5f2!23i1301875" 
          alt="Tbilisi Map"
          className="w-full h-full object-cover opacity-90 grayscale-[20%]"
        />

        {/* 2. Custom Floating Markers (Ref: Screenshot 2026-05-04 at 12.14.35 PM.jpg) */}
        {deliveryPoints.map((point) => (
          <div 
            key={point.id}
            className="font-['Montserrat'] absolute flex flex-col items-center group cursor-pointer transition-transform hover:scale-110"
            style={{ top: point.top, left: point.left }}
          >
            {/* Pulsing Effect for active areas */}
            <div className={`font-['Montserrat'] absolute w-8 h-8 ${point.color} opacity-20 rounded-full animate-ping`}></div>
            
            {/* Marker Icon */}
            <div className={`${point.color} p-1.5 rounded-full text-white shadow-lg relative z-10`}>
              <MapPin size={16} fill="currentColor" />
            </div>

            {/* Hover Label */}
            <div className="mt-2 bg-white px-3 py-1 rounded-lg shadow-md border border-gray-100 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
              <span className="font-['Montserrat'] text-[10px] font-bold text-gray-800 uppercase">{point.name}</span>
            </div>
          </div>
        ))}

        {/* 3. Map Control Overlays */}
        <div className="absolute top-6 right-6 flex flex-col gap-2">
          <button className="font-['Montserrat'] bg-white p-3 rounded-xl shadow-md text-gray-600 hover:text-[#B0CC0D]">+</button>
          <button className="font-['Montserrat'] bg-white p-3 rounded-xl shadow-md text-gray-600 hover:text-[#B0CC0D]">-</button>
        </div>

        {/* 4. Bottom Legend (Optional) */}
        <div className="absolute bottom-6 left-6 bg-white/80 backdrop-blur-md px-6 py-3 rounded-2xl shadow-xl border border-white/50">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 bg-[#B0CC0D] rounded-full"></div>
            <span className="font-['Montserrat'] text-xs font-bold text-gray-700 uppercase tracking-wider">Active Delivery Zone</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DeliverySection;