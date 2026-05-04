import React, { useState } from 'react';
import { Wallet, Apple, Carrot, Banknote, CreditCard, Warehouse, ChevronDown } from 'lucide-react';
import image7 from "../assets/Component 6.png"

const FAQSection = () => {
  const [activeTab, setActiveTab] = useState('Cashback');
  const [openQuestion, setOpenQuestion] = useState(1); // Default first question open

  const categories = [
    { id: 'Cashback', label: 'Cashback', icon: <Wallet size={28} /> },
    { id: 'Weight loss', label: 'Weight loss', icon: <Apple size={28} /> },
    { id: 'Products', label: 'Products', icon: <Carrot size={28} /> },
    { id: 'Rates', label: 'Rates', icon: <Banknote size={28} /> },
    { id: 'Payment', label: 'Payment', icon: <CreditCard size={28} /> },
    { id: 'Storage', label: 'Storage', icon: <Warehouse size={28} /> },
  ];

  const questions = [
    {
      id: 0,
      title: "What is cashback?",
      content: ""
    },
    {
      id: 1,
      title: "How to get cashback?",
      content: "Make orders, take part in promotions, recommend us to friends or connect a family tariff. We will refund up to 50% of the order value."
    },
    {
      id: 2,
      title: "Why can I only spend part of the cashback?",
      content: "To maintain the sustainability of our bonus program, cashback covers a specific percentage of your total order."
    },
    {
      id: 3,
      title: "Where can I see how many bonus rubles I have in my account?",
      content: "You can find your balance in your personal profile under the 'Bonuses' or 'Wallet' section."
    },
    {
      id: 4,
      title: "What can I spend cashback on?",
      content: "Cashback can be used to pay for up to 50% of any future meal plan or individual delivery order."
    }
  ];

  return (
    <section className="max-w-7xl  px-4 py-20 font-sans">
      <h2 className="font-['Montserrat'] text-3xl font-[#000] uppercase mb-10 tracking-tight">FAQ</h2>

      {/* Category Tabs */}
      <div className="flex justify-center gap-4 mb-12 overflow-x-auto pb-4 scrollbar-hide">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveTab(cat.id)}
            className={`font-['Montserrat'] flex flex-col items-center justify-center min-w-[130px] h-[130px] rounded-[30px] transition-all duration-300 ${
              activeTab === cat.id 
                ? 'bg-[#B0CC0D] text-white shadow-lg shadow-lime-100' 
                : 'bg-gray-50 text-gray-800 hover:bg-gray-100'
            }`}
          >
            <div className="mb-3">{cat.icon}</div>
            <span className="font-['Montserrat'] text-[11px] font-bold uppercase tracking-wider">{cat.label}</span>
          </button>
        ))}
      </div>

      {/* Questions List */}
      <div className="space-y-2 mx-[10%]">
        {questions.map((q) => (
          <div key={q.id} className="border-b border-gray-200">
            <button
              onClick={() => setOpenQuestion(openQuestion === q.id ? null : q.id)}
              className="w-full py-6 flex justify-between items-center text-left group"
            >
              <h3 className={`font-['Montserrat'] text-lg font-bold transition-colors ${
                openQuestion === q.id ? 'text-[#B0CC0D]' : 'text-gray-900'
              }`}>
                {q.title}
              </h3>
              <ChevronDown 
                className={`transition-transform duration-300 text-gray-400 ${
                  openQuestion === q.id ? 'rotate-180 text-[#B0CC0D]' : ''
                }`} 
                size={20} 
              />
            </button>
            
            {/* Accordion Content */}
            <div className={`font-['Montserrat'] overflow-hidden transition-all duration-300 ease-in-out ${
              openQuestion === q.id ? 'max-h-40 pb-8' : 'max-h-0'
            }`}>
              <p className="font-['Montserrat'] text-gray-600 text-sm leading-relaxed max-w-2xl">
                {q.content || "Placeholder content for this specific frequently asked question."}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FAQSection;