import React, { useEffect, useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

/* ================= ALL STATS (TOTAL 6) ================= */
const stats = [
  { value: "16", label: "States" },
  { value: "46", label: "Schools in Tamilnadu & Puducherry" },
  { value: "10000", label: "Teachers in Tamilnadu" },
  { value: "75000", label: "Students in Tamilnadu" },
  { value: "40+", label: "Years of Experience" },
  { value: "15+", label: "ECA Activities" },
];

const ITEMS_PER_SLIDE = 4;

const StatsBanner = () => {
  const [index, setIndex] = useState(0);

  /* ================= AUTO SLIDE ================= */
  useEffect(() => {
    const interval = setInterval(() => {
      handleNext();
    }, 3500);

    return () => clearInterval(interval);
  }, [index]);

  /* ================= HANDLERS ================= */
  const handleNext = () => {
    setIndex((prev) => (prev + 1) % stats.length);
  };

  const handlePrev = () => {
    setIndex((prev) =>
      prev === 0 ? stats.length - 1 : prev - 1
    );
  };

  /* ================= CIRCULAR VISIBLE ITEMS ================= */
  const visibleStats = Array.from({ length: ITEMS_PER_SLIDE }).map(
    (_, i) => stats[(index + i) % stats.length]
  );

  return (
    <div
      className="relative bg-cover bg-center py-16"
      style={{ backgroundImage: "url('/Images/stats-bg.jpg')" }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-[#0b2b4b]/90"></div>

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between text-white">

          {/* LEFT ARROW */}
          <button
            onClick={handlePrev}
            className="hidden md:flex text-2xl opacity-70 hover:opacity-100 transition"
          >
            <FaChevronLeft />
          </button>

          {/* STATS */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10 flex-1 text-center transition-all duration-500">
            {visibleStats.map((item, i) => (
              <div key={i}>
                <h2 className="text-4xl md:text-5xl font-bold">
                  {item.value}
                </h2>
                <div className="w-10 h-1 bg-red-500 mx-auto my-2"></div>
                <p className="text-sm md:text-base opacity-90">
                  {item.label}
                </p>
              </div>
            ))}
          </div>

          {/* RIGHT ARROW */}
          <button
            onClick={handleNext}
            className="hidden md:flex text-2xl opacity-70 hover:opacity-100 transition"
          >
            <FaChevronRight />
          </button>

        </div>
      </div>
    </div>
  );
};

export default StatsBanner;
