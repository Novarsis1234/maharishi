import React, { useState, useEffect } from "react";
import overviewImg from "../../assets/images/m-art.jpg";
import { Link } from "react-router-dom";

// Slider Images (5)
const sliderImages = [
  "/Images/art1.jpg",
  "/Images/art2.jpg",
  "/Images/art3.jpg",
  "/Images/art4.jpg",
  "/Images/art5.jpg",
];

const Artroom = () => {
  const [active, setActive] = useState(0);

  // 🔁 AUTO SLIDE EVERY 2 SECONDS
  useEffect(() => {
    const interval = setInterval(() => {
      setActive((prev) => (prev === sliderImages.length - 1 ? 0 : prev + 1));
    }, 2000);

    return () => clearInterval(interval); // cleanup
  }, []);

  return (
    <div>
      {/* ================= TOP BANNER ================= */}
      <div className="relative w-full h-[260px] md:h-[380px] lg:h-[450px] overflow-hidden">
        <img
          src={overviewImg}
          alt="Auditorium & Cafeteria"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/30"></div>

        <div className="absolute inset-0 flex items-center px-6 md:px-16">
          <div className="flex items-center gap-4">
            <span className="w-1 h-12 bg-red-600"></span>
            <h1 className="text-white text-3xl md:text-4xl lg:text-5xl font-bold">
              ART ROOM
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
          <span className="text-red-600 font-semibold"> ART ROOM</span>
        </div>
      </div>

      {/* ================= CONTENT SECTION ================= */}
      <div className="max-w-7xl mx-auto px-6 md:px-16 py-14 grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        {/* ===== LEFT TEXT ===== */}
        <div>
          <h2 className="text-3xl font-bold text-red-600 mb-4"> ART ROOM</h2>
          <p className="text-gray-700 leading-relaxed mb-8">
            The Art Room is fully equipped for creative artwork, with generously
            sized tables, cupboards for storage, easels for canvas work and a
            double sink for prep work. To build vivid, inspiring workspaces, the
            rooms are strategically placed to catch plenty of light and are
            adorned with displays of students' work. The Art and Craft room
            allows students to hone their skills and broaden their artistic
            horizons. We work with kids to help them gain trust and improve the
            social skills they need to succeed in school and in life.
          </p>
        </div>

        {/* ===== RIGHT IMAGE SLIDER ===== */}
        <div className="relative w-full h-[360px] rounded-lg overflow-hidden shadow-lg">
          <img
            src={sliderImages[active]}
            alt="Cafeteria"
            className="w-full h-full object-cover transition duration-700 ease-in-out"
          />

          {/* DOTS */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            {sliderImages.map((_, index) => (
              <button
                key={index}
                onClick={() => setActive(index)}
                className={`w-3 h-3 rounded-full transition ${
                  active === index ? "bg-green-500" : "bg-red-500"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Artroom;
