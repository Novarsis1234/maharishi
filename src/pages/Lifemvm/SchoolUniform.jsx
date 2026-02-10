import React from 'react';
import overviewImg from "../../assets/images/m-SchoolUniform.jpg";
import { Link } from "react-router-dom"; 

const uniformImages = [
  "/Images/schooluniform1.jpg",
  "/Images/schooluniform2.jpg",
  "/Images/schooluniform3.jpg",
  "/Images/schooluniform4.jpg",
  "/Images/schooluniform5.jpg",
];


const SchoolUniform = () => {
  return (
   <> 
      <div className="relative w-full h-[260px] md:h-[380px] lg:h-[550px] overflow-hidden">
        <img
          src={overviewImg}
          alt="School Overview"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 "></div>

        <div className="absolute inset-0 flex items-center px-6 md:px-16">
          <div className="flex items-center gap-4">
            <span className="w-1 h-12 bg-red-600"></span>
            <h1 className="text-white text-3xl md:text-4xl lg:text-5xl font-bold">
             School Uniform
            </h1>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 md:px-16 pt-6">
        <div className="flex justify-end text-sm font-medium">
          <Link to="/" className="text-gray-600 hover:text-red-600 transition">
            HOME
          </Link>
          <span className="mx-2 text-gray-400">/</span>
          <span className="text-red-600 font-semibold">
           SCHOOL UNIFORMS
          </span>
        </div>
      </div>  

      {/* images  */}
       <div className="max-w-6xl mx-auto px-6 md:px-16 py-16">

      {/* ===== TITLE ===== */}
      <h2 className="text-3xl md:text-4xl font-bold text-red-600 text-center mb-12">
        School Uniform
      </h2>

      {/* ===== IMAGES ===== */}
      <div className="flex flex-col gap-12">
        {uniformImages.map((img, index) => (
          <div
            key={index}
            className="border-8 border-indigo-700 p-4 bg-white shadow-lg"
          >
            <img
              src={img}
              alt={`School Uniform ${index + 1}`}
              className="w-full object-contain"
            />
          </div>
        ))}
      </div>

    </div>
   </>
  );
}

export default SchoolUniform;
