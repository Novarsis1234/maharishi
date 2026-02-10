import React from 'react';
import overviewImg from "../../assets/images/mathsQuics.png";
import { Link } from "react-router-dom";

const MathQuiz = () => {
  return (
   <>
     {/* ================= TOP BANNER ================= */}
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
          Download Math Quiz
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
          <span className="text-red-600 font-semibold">MATHS PRATICES</span>
        </div>
      </div>  

   <div className="max-w-7xl mx-auto px-6 md:px-16 py-14">
  <div className="grid grid-cols-1 place-items-center">

    {/* ===== CARD ===== */}
    <a
      href="/Images/mvm-prospectus.pdf"
      target="_blank"
      rel="noopener noreferrer"
      className="group block shadow-xl rounded-lg overflow-hidden w-full md:w-[420px]"
    >
      <div className="relative h-[280px]">
        {/* Background Image */}
        <img
          src="/Images/download_pdf.jpg"
          alt="School Prospectus"
          className="w-full h-full object-cover grayscale"
        />

        {/* Overlay Border */}
        <div className="absolute inset-4 border border-white/60"></div>

        {/* PDF ICON */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="bg-red-600 w-20 h-20 rounded-full flex items-center justify-center">
            <img
              src="/Images/pdf-icon.svg"
              alt="PDF"
              className="w-10 h-10"
            />
          </div>
        </div>
      </div>

      {/* Bottom Title */}
      <div className="bg-red-600 text-white text-center py-4 text-lg font-semibold flex items-center justify-center gap-2">
        School Prospectus 1
        <span className="text-xl">↓</span>
      </div>
    </a>

  </div>
</div>

   </>
  );
}

export default MathQuiz;
