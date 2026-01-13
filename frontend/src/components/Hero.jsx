import React from "react";
import { useNavigate } from "react-router-dom";


export default function Hero() {

  const navigate = useNavigate();
  
  return (
    <section className="relative z-0 flex flex-col items-center justify-between px-10 py-16 md:flex-row bg-green-50">
      <div onClick={() => navigate(`/product`)} className="max-w-md space-y-4">
        <h3 className="text-sm font-semibold text-green-600">NEW ARRIVAL</h3>
        <h1 className="text-4xl font-bold text-gray-800">
          Discover Our <span className="text-green-700">New Product Collection</span>
        </h1>
        <p className="text-gray-600">
          Lengkapi perlengkapan Outdoormu dengan sewa alat terbaik dari OutRent!
        </p>
        <button className="px-6 py-3 mt-4 text-white bg-green-600 rounded-md hover:bg-green-700">
          Sewa Sekarang
        </button>
      </div>

      <img
        src="/image/hero-camping.jpg"
        alt="Camping"
        className="w-full mt-8 shadow-md md:w-1/2 rounded-xl md:mt-0"
      />
    </section>
  );
}
