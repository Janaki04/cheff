import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Apple, Beef, Droplets } from 'lucide-react';
import image2 from "../assets/as.png"
import image3 from "../assets/jk.png"
import image4 from "../assets/sd.png"

const MenuSection = () => {

  const [activePlan, setActivePlan] = useState('POWER');
  const [activeDay, setActiveDay] = useState('Monday');
  const [startIndex, setStartIndex] = useState(0);


  const plans = [
    { id: 'POWER', kcal: '1800 KCAL' },
    { id: 'SLIM', kcal: '1500 KCAL' },
    { id: 'BALANCE', kcal: '1300 KCAL' },
    { id: 'BALANCE', kcal: '1600 KCAL' },
    { id: 'SLIM', kcal: '1200 KCAL' },
    { id: 'BALANCE', kcal: '100 KCAL' },
    { id: 'SLIM', kcal: '1200 KCAL' },
    { id: 'SLIM', kcal: '1200 KCAL' },
  ];

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  const allMeals = [
    { id: '01', type: 'BREAKFAST', title: 'Chicken fricassee with mushrooms and bulgur', protein: 15, fat: 7, carbs: 24, energy: 285, weight: 345 ,img:image2},
    { id: '02', type: 'BREAKFAST 2', title: 'Chicken fricassee with mushrooms and bulgur', protein: 15, fat: 7, carbs: 24, energy: 285, weight: 345,img:image3 },
    { id: '03', type: 'LUNCH', title: 'Chicken fricassee with mushrooms and bulgur', protein: 15, fat: 7, carbs: 24, energy: 285, weight: 345,img:image4 },
    { id: '04', type: 'SNACK', title: 'Chicken fricassee with mushrooms and bulgur', protein: 15, fat: 7, carbs: 24, energy: 285, weight: 345,img:image3 },
    { id: '05', type: 'DINNER', title: 'Chicken fricassee with mushrooms and bulgur', protein: 15, fat: 7, carbs: 24, energy: 285, weight: 345,img:image4 },
    { id: '01', type: 'BREAKFAST', title: 'Chicken fricassee with mushrooms and bulgur', protein: 15, fat: 7, carbs: 24, energy: 285, weight: 345 ,img:image2},
  ];


  const itemsVisible = 3; 
  
  const handleNext = () => {
    if (startIndex + itemsVisible < allMeals.length) {
      setStartIndex(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (startIndex > 0) {
      setStartIndex(prev => prev - 1);
    }
  };

  const visibleMeals = allMeals.slice(startIndex, startIndex + itemsVisible);

  return (
    <section className="max-w-7xl mx-auto px-4 py-16 font-sans">
      <h2 className="font-['Montserrat'] text-4xl font-black mb-10 uppercase tracking-tight text-gray-900">Our Menu</h2>

  
      <div className="flex flex-wrap gap-4 mb-10">
        {plans.map((plan) => (
          <button
            key={plan.id}
            onClick={() => setActivePlan(plan.id)}
            className={`font-['Montserrat'] font-bold text-[16px] px-8 py-3 rounded-xl text-center transition-all duration-200 border-none outline-none ${
              activePlan === plan.id 
                ? 'bg-[#B0CC0D] text-white shadow-lg shadow-lime-200' 
                : 'bg-gray-200 text-gray-500 hover:bg-gray-300'
            }`}
          >
            <div className="font-['Montserrat'] font-bold text-[16px] font-extrabold text-sm leading-tight">{plan.id}</div>
            <div className="font-['Montserrat'] font-bold text-[16px] text-[10px] font-bold opacity-80">{plan.kcal}</div>
          </button>
        ))}
      </div>

   
      <div className="bg-[#B0CC0D] rounded-[50px] p-6 md:p-12 relative overflow-hidden">
        
      
        <div className="flex flex-col lg:flex-row justify-between items-center gap-8 mb-12">
          <div className="flex flex-wrap justify-center gap-2 bg-white/20 p-2 rounded-[22px]">
            {days.map((day) => (
              <button
                key={day}
                onClick={() => setActiveDay(day)}
                className={`font-['Montserrat'] font-bold  px-5 py-2.5 rounded-2xl text-xs font-bold transition-all ${
                  activeDay === day ? 'bg-white text-[#B0CC0D]' : 'text-white hover:bg-white/10'
                }`}
              >
                {day}
              </button>
            ))}
          </div>
          
          <div className="flex items-center gap-5 text-white">
            <button className="p-1.5 border border-white/40 rounded-full hover:bg-white/10"><ChevronLeft size={20}/></button>
            <div className="text-center">
              <span className="font-['Montserrat'] font-bold text-[16px] block font-black text-xl tracking-wide uppercase leading-none">Week 1</span>
              <span className="font-['Montserrat'] font-bold text-[16px] text-[10px] font-medium opacity-80 italic">This week</span>
            </div>
            <button className="p-1.5 border border-white/40 rounded-full hover:bg-white/10"><ChevronRight size={20}/></button>
          </div>
        </div>

  
        <div className="relative flex items-center">
       
          <button 
            onClick={handlePrev}
            className={`absolute -left-6 z-20 p-3 rounded-full text-white bg-[#B0CC0D]  transition-all ${startIndex === 0 ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
          >
            <ChevronLeft size={36} strokeWidth={2.5}/>
          </button>
          
  
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
            {visibleMeals.map((meal) => (
              <div key={meal.id} className="font-['Montserrat'] bg-white rounded-[40px] p-7 relative shadow-2xl transition-transform hover:-translate-y-2 duration-300">
                <span className="absolute top-5 right-5 bg-[#FFA800] text-white font-black w-9 h-9 flex items-center justify-center rounded-full text-sm">
                  {meal.id}
                </span>
                
                {/* <div className="aspect-square bg-gray-50 rounded-3xl mb-5 overflow-hidden border border-gray-100"> */}
                   <img 
                    src={meal.img}
                    alt={meal.type} 
                    className="w-full  object-contain p-2 " 
                   />
            
                
                <h4 className="text-[#B0CC0D] font-['Montserrat'] font-extrabold text-[11px] mb-1 uppercase tracking-widest">{meal.type}</h4>
                <p className="font-bold text-gray-900 text-[15px] leading-snug mb-5 min-h-[44px]">{meal.title}</p>
                
                <div className="text-[11px] text-gray-500 space-y-2 border-t border-gray-100 pt-5 font-medium">
                  <div className="font-['Montserrat'] flex justify-between items-center"><span>Protein</span> <span>{meal.protein} g</span></div>
                  <div className="font-['Montserrat'] flex justify-between items-center"><span>Fat</span> <span>{meal.fat} g</span></div>
                  <div className="font-['Montserrat'] flex justify-between items-center"><span>Carbohydrates</span> <span>{meal.carbs} g</span></div>
                  <div className="font-['Montserrat'] flex justify-between items-center"><span>Energy</span> <span>{meal.energy} kcal</span></div>
                  <div className="font-['Montserrat'] flex justify-between items-center"><span>Total weight</span> <span>{meal.weight} g</span></div>
                </div>
              </div>
            ))}
          </div>

          {/* Right Navigation Chevron */}
          <button 
            onClick={handleNext}
            className={`font-['Montserrat'] absolute -right-6 z-20 p-3 rounded-full text-white bg-[#B0CC0D] transition-all ${startIndex + itemsVisible >= allMeals.length ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
          >
            <ChevronRight size={36} strokeWidth={2.5}/>
          </button>
        </div>

        {/* Footer: Stats and CTA */}
        <div className="font-['Montserrat'] mt-12 bg-white rounded-[32px] p-5 md:p-7 flex flex-col md:flex-row justify-between items-center gap-8 shadow-xl">
          <div className="font-['Montserrat'] flex items-center gap-4 bg-[#FFA800] text-white px-7 py-3.5 rounded-2xl cursor-pointer hover:bg-[#FFA800] transition-colors group">
            <div className="font-['Montserrat'] text-[10px] font-black uppercase leading-tight">From 56<br/><span className="text-sm">GEL/DAY</span></div>
            <ChevronRight size={22} className="group-hover:translate-x-1 transition-transform"/>
          </div>

          <div className="font-['Montserrat'] text-gray-800 text-sm hidden lg:block border-l-2 border-gray-100 pl-8">
            <span className="font-['Montserrat'] block opacity-60">Total on {activeDay}:</span>
            <span className="font-['Montserrat'] font-black text-lg">1435 kcal</span>
          </div>

          <div className="flex gap-10">
            <div className="flex items-center gap-3">
              <Beef size={24} className="text-gray-300"/>
              <div><b className="font-['Montserrat'] block text-lg leading-none">71</b><span className="text-[9px] text-gray-400 uppercase font-bold tracking-tighter">Protein</span></div>
            </div>
            <div className="flex items-center gap-3">
              <Droplets size={24} className="text-gray-300"/>
              <div><b className="font-['Montserrat'] block text-lg leading-none">70</b><span className="text-[9px] text-gray-400 uppercase font-bold tracking-tighter">Fat</span></div>
            </div>
            <div className="flex items-center gap-3">
              <Apple size={24} className="text-gray-300"/>
              <div><b className="font-['Montserrat'] block text-lg leading-none">129</b><span className="text-[9px] text-gray-400 uppercase font-bold tracking-tighter">Carbs</span></div>
            </div>
          </div>

          <button className="font-['Montserrat'] w-full md:w-auto bg-[#FFA800] hover:bg-orange-500 text-white px-14 py-4 rounded-full font-black uppercase tracking-wide text-sm shadow-lg shadow-orange-100 transition-all active:scale-95">
            Order now
          </button>
        </div>
      </div>
    </section>
  );
};

export default MenuSection;