import React from "react";
import overviewImg from "../../assets/images/m-Institutions.jpg";
import principalImg from "../../assets/images/Institutionsimage.jpg";
import { Link } from "react-router-dom";

const Institutions = () => {
  return (
    <>
      {/* banner  */}
      <div className="relative w-full h-[260px] md:h-[380px] lg:h-[450px] overflow-hidden">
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
              Institutions
            </h1>
          </div>
        </div>
      </div>
      {/* image  */}
      <div className="max-w-7xl mx-auto px-6 md:px-16 pt-6">
        <div className="flex justify-end text-sm font-medium">
          <Link to="/" className="text-gray-600 hover:text-red-600 transition">
            HOME
          </Link>
          <span className="mx-2 text-gray-400">/</span>
          <span className="text-red-600 font-semibold">Institutions</span>
        </div>
      </div>

      {/* massage  */}
      <div className="max-w-7xl mx-auto px-6 md:px-16 py-16">
        {/* ===== MAIN CONTENT ===== */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          {/* ===== LEFT TEXT ===== */}
          <div>
            <p className="text-black leading-relaxed mb-6 text-justify">
              There are 40 plus branches in Tamil Nadu and about 1,00,000
              students studying in our group schools. Most of the students, who
              studied in MVM schools , have got admission into various
              professional courses offered by prestigious institutions located
              in India and abroad. Since Transcendental meditation, Yoga and
              Pranayma are integral part of our curriculum, the students who
              study, develop a calm and composed attitude and move towards their
              goal with ease.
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
};

export default Institutions;
