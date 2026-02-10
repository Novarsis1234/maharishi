import React from "react";
import overviewImg from "../../assets/images/m-newsletter.jpg";
import { Link } from "react-router-dom";

/* ================= NEWSLETTER DATA ================= */
const newsletters = [
  // ---------- TOP 12 ----------
  { title: "MVM News Letter : #1", date: "April - Sep 2025", pdf: "/Images/Newsletter1.pdf" },
  { title: "MVM News Letter : #3", date: "Dec - Mar 2025", pdf: "/pdfs/newsletter-2025-2.pdf" },
  { title: "MVM News Letter : #2", date: "Aug - Nov 2024", pdf: "/Images/Newsletter3.pdf" },
  { title: "MVM News Letter : #1", date: "April - July 2024", pdf: "/pdfs/newsletter-2024-2.pdf" },
  { title: "MVM Magazine", date: "2023 - 24", pdf: "/pdfs/mvm-magazine-2023.pdf" },
  { title: "MVM News Letter : #2", date: "July - Sep 2023", pdf: "/Images/Newsletter5.pdf" },
  { title: "MVM News Letter : #1", date: "April - June 2023", pdf: "/pdfs/newsletter-2023-2.pdf" },
  { title: "MVM News Letter : #6", date: "Feb & Mar 2023", pdf: "/pdfs/newsletter-2023-3.pdf" },
  { title: "MVM News Letter : #5", date: "Dec & Jan 2023", pdf: "/pdfs/newsletter-2023-4.pdf" },
  { title: "MVM News Letter : #4", date: "Oct & Nov 2022", pdf: "/pdfs/newsletter-2022-1.pdf" },
  { title: "MVM News Letter : #3", date: "Aug & Sep 2022", pdf: "/pdfs/newsletter-2022-2.pdf" },
  { title: "MVM News Letter : #2", date: "June & July 2022", pdf: "/pdfs/newsletter-2022-3.pdf" },

  // ---------- BOTTOM 12 ----------
  { title: "MVM News Letter : #1", date: "Apr & May 2022", pdf: "/Images/Newsletter24.pdf" },
  { title: "MVM News Letter : #6", date: "Feb & Mar 2022", pdf: "/Images/Newsletter14.pdf" },
  { title: "MVM News Letter : #5", date: "Dec & Jan 2022", pdf: "/Images/Newsletter15.pdf" },
  { title: "MVM News Letter : #4", date: "Oct & Nov 2021", pdf: "/Images/Newsletter16.pdf" },
  { title: "MVM News Letter : #3", date: "Aug & Sep 2021", pdf: "/Images/Newsletter17.pdf" },
  { title: "MVM News Letter : #2", date: "June & July 2021", pdf: "/Images/Newsletter18.pdf" },
  { title: "MVM News Letter : #1", date: "April & May 2021", pdf: "/Images/Newsletter19.pdf" },
  { title: "MVM News Letter : #1", date: "June & July 2020", pdf: "/Images/Newsletter20.pdf" },
  { title: "MVM News Letter : #2", date: "Aug & Sep 2020", pdf: "/Images/Newsletter21.pdf" },
  { title: "MVM News Letter : #3", date: "Oct & Nov 2020", pdf: "/Images/Newsletter22.pdf" },
  { title: "MVM News Letter : #4", date: "Dec & Jan 2021", pdf: "/Images/Newsletter23.pdf" },
  { title: "MVM News Letter : #5", date: "Feb & Mar 2021", pdf: "/Images/Newsletter24.pdf" },
];

/* ================= PDF CARD ================= */
const PdfCard = ({ item }) => (
  <a
    href={item.pdf}
    target="_blank"
    rel="noopener noreferrer"
    className="group block rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition"
  >
    <div className="relative h-[260px]">
      <img
        src="/Images/download_pdf.jpg"
        alt={item.title}
        className="w-full h-full object-cover grayscale"
      />

      {/* PDF ICON */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="bg-red-600 w-20 h-20 rounded-full flex items-center justify-center">
          <img src="/Images/pdf-icon.svg" alt="PDF" className="w-10 h-10" />
        </div>
      </div>
    </div>

    {/* TITLE */}
    <div className="bg-red-600 text-white text-center py-3 text-sm font-semibold">
      {item.title}
      <br />
      <span className="text-xs">{item.date} ⬇</span>
    </div>
  </a>
);

/* ================= MAIN COMPONENT ================= */
const Newsletters = () => {
  return (
    <>
      {/* ================= TOP BANNER ================= */}
      <div className="relative w-full h-[260px] md:h-[380px] lg:h-[550px] overflow-hidden">
        <img src={overviewImg} alt="Newsletters" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/30"></div>

        <div className="absolute inset-0 flex items-center px-6 md:px-16">
          <div className="flex items-center gap-4">
            <span className="w-1 h-12 bg-red-600"></span>
            <h1 className="text-white text-3xl md:text-4xl lg:text-5xl font-bold">
              Newsletters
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
          <span className="text-red-600 font-semibold">NEWSLETTERS</span>
        </div>
      </div>

      {/* ================= CONTENT ================= */}
      <div className="max-w-7xl mx-auto px-6 md:px-16 py-14 space-y-16">

        {/* ===== FIRST IMAGE – 12 CARDS ===== */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {newsletters.slice(0, 12).map((item, index) => (
            <PdfCard key={index} item={item} />
          ))}
        </div>

        {/* ===== SECOND IMAGE – 12 CARDS ===== */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {newsletters.slice(12, 24).map((item, index) => (
            <PdfCard key={index} item={item} />
          ))}
        </div>

      </div>
    </>
  );
};

export default Newsletters;
