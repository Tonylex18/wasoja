import React from 'react'
import Logo from '../assets/logo.png';
import Discount from "../assets/discount.png"
import Retail from "../assets/retail.png"
import { Torus } from 'lucide-react';

const Home = ({ onNavigate }) => {
    return (
      <div className="min-h-screen bg-white">
        <div className="container mx-auto px-4 py-1">
          <div className="flex justify-between items-center mb-10">
            <div className="flex items-center">
              <div className="">
                <img src={Logo} alt="Wasoja logo" className='w-24 h-auto object-cover' />
              </div>
            </div>
            <div className="text-sm text-gray-600">English (UK)</div>
          </div>
  
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl font-bold mb-4">Welcome to Wasoja</h1>
            <p className="text-gray-600 mb-12">Choose your journey</p>
  
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div 
                onClick={() => onNavigate('signup')}
                className="bg-cyan-50 p-8 rounded-lg cursor-pointer hover:shadow-lg transition-shadow"
              >
                <div className="flex flex-col items-center justify-center gap-5 mb-4">
                <Torus />
                  <img src={Discount} className='w-16 h-auto object-cover' alt="Discount image" />
                </div>
                <h2 className="text-2xl font-semibold mb-3">I want to sell</h2>
                <p className="text-gray-600">Set up your stall and sell products to African diaspora worldwide</p>
              </div>
  
              <div 
                onClick={() => onNavigate('welcome')}
                className="bg-cyan-50 p-8 rounded-lg cursor-pointer hover:shadow-lg transition-shadow"
              >
                <div className="flex flex-col items-center gap-5 justify-center mb-4">
                <Torus />
                  <img src={Retail} alt="Retail image" className='w-16 h-auto object-cover' />
                </div>
                <h2 className="text-2xl font-semibold mb-3">I want to buy</h2>
                <p className="text-gray-600">Browse authentic Nigerian products from verified vendors</p>
              </div>
            </div>
  
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Already have an account? </span>
              <button onClick={() => onNavigate('welcome')} className="text-white px-3 border-none cursor-pointer decoration-0 py-1 rounded-full bg-[#026E78] font-semibold hover:underline">
                Log In.
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

export default Home