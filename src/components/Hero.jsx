import React from 'react';
import image1 from "../assets/1732 1.png"
import pepper from "../assets/60.png"

const Hero = () => {
  return (
    <section className="relative w-full min-h-[500px] flex items-center justify-center px-4 py-12 md:py-20 overflow-hidden">
      
      <div className="relative w-full max-w-6xl bg-[#B0CC0D] rounded-[40px] md:rounded-[60px] flex flex-col md:flex-row items-start p-8 md:p-16 min-h-[400px]">
        
        <div className="w-full md:w-1/2 z-10 text-white space-y-6">
          <h1 className="text-left font-['Montserrat'] font-bold text-4xl md:text-6xl lg:text-7xl font-[#fff] leading-tight uppercase tracking-tight">
            Your <br /> Personal <br /> Cook
          </h1>
          <p className="text-left font-['Montserrat'] font-bold text-lg md:text-xl font-medium opacity-90">
            The balanced diet for every day
          </p>
          <button className="flex bg-[#FFA800] font-['Montserrat'] font-bold hover:bg-[#FFA800] text-white px-8 py-4 rounded-full font-bold text-sm md:text-base transition-transform active:scale-95 shadow-lg">
            Make your choice
          </button>
        </div>

        <div className="relative w-full md:w-1/2 mt-12 flex justify-center ">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] border border-white/60 rounded-full hidden md:block"></div>
          
          <img 
            src={image1} 
            alt="Avocado Toast" 
            className="relative z-10 w-full max-w-[600px] drop-shadow-2xl object-contain"
          />
        </div>

        <div className="absolute -top-6 left-1/3 md:left-[45%] z-20">
          <img src="https://pngimg.com/uploads/basil/basil_PNG15.png" className="w-12 md:w-20 rotate-45" alt="basil" />
        </div>
        
        <div className="absolute -bottom-13 -left-2 md:-left-8 z-20">
          <img src="https://pngimg.com/uploads/basil/basil_PNG15.png" className="w-16 md:w-24 -rotate-12" alt="basil" />
        </div>

        <div className="absolute bottom-10 -right-4 md:-right-10 z-20 hidden sm:block">
          <img src={pepper} className="w-60 md:w-62" alt="pepper" />
        </div>
      </div>
    </section>
  );
};

export default Hero;