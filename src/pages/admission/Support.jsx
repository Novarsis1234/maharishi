import React from 'react';
import overviewImg from "../../assets/images/m-support.jpg";
import { Link } from "react-router-dom";
import principalImg from "../../assets/images/support.jpg"; 

const Support = () => {
  return (
   <>
   <div className="relative w-full h-[260px] md:h-[380px] lg:h-[450px] overflow-hidden">
        <img
          src={overviewImg}
          alt="Why MVM"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/20"></div>

        <div className="absolute inset-0 flex items-center px-6 md:px-16">
          <div className="flex items-center gap-4">
            <span className="w-1 h-12 bg-red-600"></span>
            <h1 className="text-white text-3xl md:text-4xl lg:text-5xl font-bold">
           Support / Visit Campus
            </h1>
          </div>
        </div>
      </div>

      {/* ================= BREADCRUMB ================= */}
      <div className="max-w-7xl mx-auto px-6 md:px-16 pt-6">
        <div className="flex justify-end text-sm font-medium">
          <Link to="/" className="text-gray-600 hover:text-red-600 transition">
            HOME
          </Link>
          <span className="mx-2 text-gray-400">/</span>
          <span className="text-red-600 font-semibold">PLEASE CONTACT</span>
        </div>
      </div> 
    
     
      {/* massage  */}
      <div className="max-w-7xl mx-auto px-6 md:px-16 py-16">

    

      {/* ===== MAIN CONTENT ===== */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">

        {/* ===== LEFT TEXT ===== */}
        <div>
          <h1 className="text-4xl font-semibold text-red-600 mb-6">
           Please contact
          </h1>

          <p className="text-black leading-relaxed mb-6 text-justify">
           Kindly call us on our helpline numbers between 9.00 a.m. and 5.00 p.m. on working days
          </p>

          <p className="text-black leading-relaxed mb-6 text-justify">
          for scheduling a campus visit, please contact: 8903370863 | 8903370871
          </p>

        
        </div>

        {/* ===== RIGHT IMAGE ===== */}
        <div className="w-full">
          <img
            src={principalImg}
            alt="Principal"
            className="w-full h-auto rounded-md shadow-lg"
          />
        </div>

      </div>
    </div>

   </>
  );
}

export default Support;
