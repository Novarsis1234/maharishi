import React, { useEffect, useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

/* ================= PARTNERS DATA (11 LOGOS) ================= */
const partners = [
  "/Images/partner1.jpg",
  "/Images/partner2.jpg",
  "/Images/partner3.jpg",
  "/Images/partner4.jpg",
  "/Images/partner5.jpg",
  "/Images/partner6.jpg",
  "/Images/partner7.jpg",
  "/Images/partner8.jpg",
  "/Images/partner9.jpg",
  "/Images/partner10.jpg",
  "/Images/partner11.jpg",
  ];

const ITEMS_PER_VIEW = 5;

const MVMPartnersSlider = () => {
  const [index, setIndex] = useState(0);

  /* ================= AUTO SLIDE ================= */
  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 3000);

    return () => clearInterval(timer);
  }, [index]);

  const handleNext = () => {
    setIndex((prev) =>
      prev + ITEMS_PER_VIEW >= partners.length ? 0 : prev + ITEMS_PER_VIEW
    );
  };

  const handlePrev = () => {
    setIndex((prev) =>
      prev - ITEMS_PER_VIEW < 0
        ? partners.length - ITEMS_PER_VIEW
        : prev - ITEMS_PER_VIEW
    );
  };

  return (
    <div
      className="relative py-20 bg-cover bg-center"
      style={{ backgroundImage: "url('/Images/partners-bg.jpg')" }}
    >
      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-black/60"></div>

      <div className="relative max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold text-white mb-2">
          MVM Partners
        </h2>
        <p className="text-orange-400 font-semibold mb-10">
          A great place for a learning!
        </p>

        {/* ================= SLIDER ================= */}
        <div className="relative flex items-center">

          {/* LEFT BUTTON */}
          <button
            onClick={handlePrev}
            className="absolute -left-6 z-10 bg-white/20 hover:bg-white/40 text-white p-3 rounded-full"
          >
            <FaChevronLeft />
          </button>

          {/* SLIDER TRACK */}
          <div className="overflow-hidden w-full">
            <div
              className="flex gap-6 transition-transform duration-700"
              style={{
                transform: `translateX(-${(index / partners.length) * 100}%)`,
              }}
            >
              {partners.map((logo, i) => (
                <div
                  key={i}
                  className="min-w-[20%] bg-white p-4 flex items-center justify-center"
                >
                  <img
                    src={logo}
                    alt="Partner"
                    className="h-20 object-contain"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT BUTTON */}
          <button
            onClick={handleNext}
            className="absolute -right-6 z-10 bg-white/20 hover:bg-white/40 text-white p-3 rounded-full"
          >
            <FaChevronRight />
          </button>

        </div>
      </div>
    </div>
  );
};

export default MVMPartnersSlider;
