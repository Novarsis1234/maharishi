import React from "react";
import overviewImg from "../../assets/images/m-formsbanner.png";
import { Link } from "react-router-dom";

/* ================= FORM DATA ================= */
const forms = [
  {
    title: "Student Leave Application",
    pdf: "/Images/forms1.pdf",
  },
  {
    title: "Student Short Leave Application",
    pdf: "/Images/forms2.pdf",
  },
  {
    title: "Transport Request Form",
    pdf: "/Images/forms3.pdf",
  },
  {
    title: "Change of Transport Point",
    pdf: "/Images/forms4.pdf",
  },
  {
    title: "Withdrawal Transport Form",
    pdf: "/Images/forms5.pdf",
  },
];

/* ================= CARD COMPONENT ================= */
const PdfCard = ({ item }) => (
  <a
    href={item.pdf}
    target="_blank"
    rel="noopener noreferrer"
    className="group block rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition"
  >
    <div className="relative h-[260px]">
      {/* Background Image */}
      <img
        src="/Images/download_pdf.jpg"
        alt={item.title}
        className="w-full h-full object-cover grayscale"
      />

      {/* Border */}
      <div className="absolute inset-4 border border-white/60"></div>

      {/* PDF Icon */}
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

    {/* Title */}
    <div className="bg-red-600 text-white text-center py-3 text-base font-semibold flex items-center justify-center gap-2">
      {item.title}
      <span className="text-lg">↓</span>
    </div>
  </a>
);

/* ================= MAIN COMPONENT ================= */
const Forms = () => {
  return (
    <>
      {/* ================= TOP BANNER ================= */}
      <div className="relative w-full h-[260px] md:h-[380px] lg:h-[450px] overflow-hidden">
        <img
          src={overviewImg}
          alt="Download Forms"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/30"></div>

        <div className="absolute inset-0 flex items-center px-6 md:px-16">
          <div className="flex items-center gap-4">
            <span className="w-1 h-12 bg-red-600"></span>
            <h1 className="text-white text-3xl md:text-4xl lg:text-5xl font-bold">
              Download Forms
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
          <span className="text-red-600 font-semibold">DOWNLOAD FORM</span>
        </div>
      </div>

      {/* ================= CONTENT ================= */}
      <div className="max-w-7xl mx-auto px-6 md:px-16 py-14 space-y-12">

        {/* ===== TOP ROW (3 CARDS) ===== */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {forms.slice(0, 3).map((item, index) => (
            <PdfCard key={index} item={item} />
          ))}
        </div>

        {/* ===== BOTTOM ROW (2 CENTERED CARDS) ===== */}
        <div className="flex flex-wrap justify-center gap-8">
          {forms.slice(3, 5).map((item, index) => (
            <div key={index} className="w-full sm:w-[45%] lg:w-[30%]">
              <PdfCard item={item} />
            </div>
          ))}
        </div>

      </div>
    </>
  );
};

export default Forms;
