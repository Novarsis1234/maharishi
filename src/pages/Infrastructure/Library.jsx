import React, { useState, useEffect } from "react";
import overviewImg from "../../assets/images/m-library.jpg";
import { Link } from "react-router-dom";

// Slider Images (5)
const sliderImages = [
  "/Images/library1.jpg",
  "/Images/library2.jpg",
  "/Images/library3.jpg",
  "/Images/library4.jpg",
  "/Images/library5.jpg",
  "/Images/library6.jpg",
];

const Library = () => {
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
              Library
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
          <span className="text-red-600 font-semibold"> Library</span>
        </div>
      </div>

      {/* ================= CONTENT SECTION ================= */}
      <div className="max-w-7xl mx-auto px-6 md:px-16 py-14 grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        {/* ===== LEFT TEXT ===== */}
        <div>
          <h2 className="text-3xl font-bold text-red-600 mb-4"> Library</h2>
          <p className="text-gray-700 leading-relaxed mb-8">
            The school has a well-equipped computerized library with a good
            selection of books. The library also provides students and teachers
            with a variety of reference books, encyclopedia, journals and
            newspapers, as well as internet access to supplement their classroom
            activities and information. Qualified, well-trained and enthusiastic
            library staff assist library users in checking out books and making
            recommendations for new books. For a smooth learning process, the
            library provides each student with access to necessary resources and
            learning materials.
          </p>

          <h2 className="text-3xl font-bold text-red-600 mb-4">
            {" "}
            General Conduct
          </h2>
          <p className="text-gray-700 leading-relaxed mb-8">
            The main objective of our Library is to support the research and
            educational activities of the Institute. It involves content
            development, acquisition, technical services, providing study
            material either books, journals, e-journals, general study material
            to its members. Our aim is to provide polite, friendly and efficient
            services without any discrimination among the users.
          </p> 

           <h4 className="text-lg font-bold text-gray-800 mb-2">
          OPENING HOURS*
        </h4>

        <ul className="text-gray-700 space-y-1">
          <li>Monday – Friday : 08.30 a.m. to 3.40 p.m.</li>
          <li>Saturday : 08.00 a.m. to 1.00 p.m.</li>
          <li>Sundays & Holidays : Closed</li>
        </ul>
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

export default Library;
