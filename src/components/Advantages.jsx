import React from 'react';
import { Truck, Calculator, Clock, Utensils, Heart } from 'lucide-react';
import image5 from "../assets/3698.png"
import image6 from "../assets/1 733.png"

const Advantages = () => {
  const advantages = [
    {
      icon: <Truck size={32} />,
      title: "We'll deliver it free of charge",
      desc: "In a convenient 2-hour interval"
    },
    {
      icon: <Calculator size={32} />,
      title: "We'll calculate calories",
      desc: "It will be easy for you to control your diet"
    },
    {
      icon: <Clock size={32} />,
      title: "We'll help you save up to 20 hours",
      desc: "of free time a week for you"
    },
    {
      icon: <Utensils size={32} />,
      title: "Everything is ready, just warm it up",
      desc: "We'll bring you ready-made dishes"
    },
    {
      icon: <Heart size={32} />,
      title: "Health & Quality focus",
      desc: "Lorem ipsum dolor sit amet consectetur."
    }
  ];

  return (
    <section className=" font-['Montserrat'] py-20 font-sans overflow-hidden">
      {/* 1. Icon Grid */}
      <div className="max-w-7xl mx-auto px-4 mb-20">
        <h2  className="font-['Montserrat'] text-3xl font-black uppercase mb-16 text-gray-900">Our Advantages</h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          {advantages.map((item, index) => (
            <div key={index} className="flex flex-col items-center text-center group">
              <div className="font-['Montserrat'] w-20 h-20 bg-[#B0CC0D] rounded-full flex items-center justify-center text-white mb-6 transition-transform group-hover:scale-110">
                {item.icon}
              </div>
              <h3 className="font-['Montserrat'] font-bold text-sm leading-tight mb-2 px-2">{item.title}</h3>
              <p className="font-['Montserrat'] text-[11px] text-gray-500 leading-relaxed px-4">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 2. CTA Green Banner */}
      <div className="bg-[#B0CC0D] relative min-h-[350px] flex items-center">
        {/* Background Text Decoration */}
        <div className="absolute inset-0 opacity-10 pointer-events-none flex items-center justify-center overflow-hidden">
            <span className="font-['Montserrat'] text-[200px] font-black text-white whitespace-nowrap">CHEF KITCHEN</span>
        </div>

        <div className="max-w-7xl mx-auto px-4 w-full relative z-10 flex flex-col md:flex-row items-center justify-between">
          
          {/* Text Side */}
          <div className="w-full md:w-1/2 text-white py-12 md:py-0">
            <h2 className="text-left font-['Montserrat'] text-5xl md:text-6xl font-black uppercase leading-tight mb-6">
              1 Day at the <br/> Price of 23$
            </h2>
            <p className="text-left font-['Montserrat'] text-sm md:text-base opacity-90 max-w-md mb-10 leading-relaxed">
              Make orders, take part in promotions, recommend us to friends or connect with our community.
            </p>
            <button className="flex font-['Montserrat'] bg-[#FFA800] hover:bg-[#FFA800] text-white px-12 py-4 rounded-full font-bold uppercase text-sm shadow-xl transition-all hover:px-14 active:scale-95">
              Sign up
            </button>
          </div>

          {/* Image Side - Floating Salad Box */}
          <div className="w-full md:w-1/2 relative flex justify-center md:justify-end py-10 md:py-0">
            {/* Main Salad Image */}
            <img 
              src= {image6}
              alt="Salad Box" 
              className="font-['Montserrat'] w-full max-w-[500px] rounded-[30px] rotate-[-5deg] shadow-2xl border-[12px] border-white/20 relative z-20"
            />
            
            {/* Floating Leaves (Decorative) */}
            <img 
              src={image5} 
              alt="tomato" 
              className="h-[15rem] w-[18rem] self-center  z-30"
            />
          </div>

        </div>
      </div>
    </section>
  );
};

export default Advantages;