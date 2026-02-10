import React from "react";
import overviewImg from "../../assets/images/m-Scout.jpg";
import { Link } from "react-router-dom";

const ScoutGuides = () => {
  return (
    <div>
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
              Scout & Guides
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
          <span className="text-red-600 font-semibold">SCOUT & GUIDES</span>
        </div>
      </div>

      {/* ================= TOP SECTION ================= */}
      <div className="max-w-7xl mx-auto px-6 md:px-16 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          {/* LEFT CONTENT */}
          <div>
            <h2 className="text-3xl font-bold text-red-600 mb-4">
              Scout & Guides
            </h2>

            <p className="text-gray-700 leading-relaxed mb-4">
              The Bharat Scouts and Guides is the national Scouting and Guiding
              association of India. The national headquarters of BSG is
              recognized by the Government of India. The mission of Scouting is
              to contribute to the education of young people, through the value
              system based on promises and law to help a better world where
              people are self-fulfilled an individuals and play a constructive
              role in society.
            </p>
          
          </div>

          {/* RIGHT IMAGE */}
          <div className="w-full h-[420px] overflow-hidden rounded-lg shadow-lg">
            <img
              src="/Images/scout.jpg"
              alt="School Library"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScoutGuides;
