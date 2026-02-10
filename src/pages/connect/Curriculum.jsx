import React from 'react';
import overviewImg from "../../assets/images/curriculum.jpg";
import { Link } from "react-router-dom"; 

const pdfList = [
  { title: "Annual Pedagogical Plan - Academic Year 2022-23", file: "/Images/curriculum1.pdf" },
  { title: "L.K.G BOOK LIST", file: "/Images/curriculum2.pdf" },
  { title: "U.K.G BOOK LIST", file: "/Images/curriculum3.pdf" },
  { title: "GRADE I BOOK LIST", file: "/Images/curriculum4.pdf" },
  { title: "GRADE II BOOK LIST", file: "/Images/curriculum5.pdf" },
  { title: "GRADE III BOOK LIST", file: "/Images/curriculum6.pdf" },
  { title: "GRADE IV BOOK LIST", file: "/Images/curriculum7.pdf" },
  { title: "GRADE V BOOK LIST", file: "/Images/curriculum8.pdf" },
  { title: "GRADE VI BOOK LIST", file: "/Images/curriculum9.pdf" },
  { title: "GRADE VII BOOK LIST", file: "/Images/curriculum10.pdf" },
  { title: "GRADE VIII BOOK LIST", file: "/Images/curriculum11.pdf" },
  { title: "GRADE IX BOOK LIST", file: "/Images/curriculum12.pdf" },
];

const Curriculum = () => {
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
           Curriculum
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
          <span className="text-red-600 font-semibold">CURRICULUM</span>
        </div>
      </div>  

      <div className="max-w-7xl mx-auto px-6 md:px-16 py-14">
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 place-items-center">

    {pdfList.map((item, index) => (
      <a
        key={index}
        href={item.file}
        target="_blank"
        rel="noopener noreferrer"
        className="group w-full max-w-[320px] shadow-xl rounded-lg overflow-hidden"
      >
        {/* IMAGE AREA */}
        <div className="relative h-[260px]">
          <img
            src="/Images/download_pdf.jpg"
            alt={item.title}
            className="w-full h-full object-cover grayscale"
          />

          {/* BORDER */}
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

        {/* TITLE */}
        <div className="bg-red-600 text-white text-center py-4 text-sm font-semibold flex items-center justify-center gap-2 px-2">
          {item.title}
          <span className="text-lg">↓</span>
        </div>
      </a>
    ))}

  </div>
</div>

    </>
  );
}

export default Curriculum;
