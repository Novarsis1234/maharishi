import React, { useState, useEffect } from "react";
import overviewImg from "../../assets/images/m-auditoriumbanner.jpg";
import { Link } from "react-router-dom";

// Slider Images (5)
const sliderImages = [
  "/Images/audi1.jpg",
  "/Images/audi2.jpg",
  "/Images/audi3.jpg",
  "/Images/audi4.jpg",
  "/Images/audi5.jpg",
];

const Auditorium = () => {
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
              Auditorium & Cafeteria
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
          <span className="text-red-600 font-semibold">
            AUDITORIUM & CAFETERIA
          </span>
        </div>
      </div>

      {/* ================= CONTENT SECTION ================= */}
      <div className="max-w-7xl mx-auto px-6 md:px-16 py-14 grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        {/* ===== LEFT TEXT ===== */}
        <div>
          <h2 className="text-3xl font-bold text-red-600 mb-4">Auditorium</h2>
          <p className="text-gray-700 leading-relaxed mb-8">
            Our school's infrastructure is incomplete without the auditorium. It
            can accommodate over 750 people. The fully air-conditioned hall,
            which features a large stage, cutting-edge sound, lighting and
            audiovisual systems, as well as specially designed flooring and
            balcony spaces can host a range of activities and functions
            including indoor sports. It is equipped with an efficient projector.
          </p>

          <h2 className="text-3xl font-bold text-red-600 mb-4">Cafeteria</h2>
          <p className="text-gray-700 leading-relaxed">
            MVM school’s cafeteria possesses a lot of potential for helping
            students change their eating habits. We ensure that the healthy
            choices, such as a sandwich, fruits and vegetables are included in
            lunch taken from home (no sweets, chips, chocolate, cookies or soft
            drinks are allowed). LKG to Grade II students have lunch in their
            classroom, where they can exercise table etiquette and have quiet
            conversation. Grade III – IX students eat lunch in the cafeteria. We
            give students ample time to eat, ensuring that they are getting
            enough nutrition, which has an impact on academic performance and
            school conduct. In the cafeteria, we have RO water, which is
            hygienic. The tables are set up in a neat and orderly way, allowing
            the children to eat their lunch properly.
          </p>
        </div>

        {/* ===== RIGHT IMAGE SLIDER ===== */}
        <div className="relative w-full h-[560px] rounded-lg overflow-hidden shadow-lg">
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

export default Auditorium;
