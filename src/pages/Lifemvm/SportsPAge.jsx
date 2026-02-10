import React, { useState, useEffect } from "react";
import overviewImg from "../../assets/images/m-sport.jpg";
import { Link } from "react-router-dom";

// Slider Images (5)
const sliderImages = [
  "/Images/sport1.jpg",
  "/Images/sport2.jpg",
  "/Images/sport3.jpg",
  "/Images/sport4.jpg",
  "/Images/sport5.jpg",
  "/Images/sport6.jpg",
  "/Images/sport7.jpg",
  "/Images/sport8.jpg",
  "/Images/sport9.jpg",
  "/Images/sport10.jpg",
  "/Images/sport11.jpg",
  "/Images/sport12.jpg",
  "/Images/sport5.jpg",
  "/Images/sport6.jpg",
  "/Images/sport7.jpg",
  "/Images/sport8.jpg",
  "/Images/sport9.jpg",
   "/Images/sport2.jpg",
  "/Images/sport3.jpg",
  "/Images/sport4.jpg",
  "/Images/sport5.jpg",
  "/Images/sport6.jpg",
];

const SportsPAge = () => {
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
              Sports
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
          <span className="text-red-600 font-semibold"> SPORTS</span>
        </div>
      </div>

      {/* ================= CONTENT SECTION ================= */}
      <div className="max-w-7xl mx-auto px-6 md:px-16 py-14 grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        {/* ===== LEFT TEXT ===== */}
        <div>
          <h2 className="text-3xl font-bold text-red-600 mb-4">Sport</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            MVM Sports Academy offers a plethora of sporting activities at
            Maharishi Vidya Mandir which include Skating, Football, Handball,
            Table Tennis, Cricket, Gymnastics, Wall climbing, Karate, Yoga,
            Kho-Kho, Volley Ball, Chess, Carrom, Ball Badminton, Archery and
            Athletics.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            The School goes for tie up with “Fitkids Education and Training
            Pvt., Ltd., to give a lot of importance to develop and work on the
            talent of the students in the field of sports. Therefore, to provide
            each student with an option of choosing a sport of their liking and
            giving them an ideal space to practice and play.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            There is a provision for indoor sports facilities in the campus.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            Gymnasium Exercise and meditation are a pre-requisite to a healthy
            life to maintain a healthy body and a healthy mind, at MVM we
            provide a right balance of both in the state of the art gymnasium,
            within the campus. Instructors and trainers are available throughout
            the day to train the students. A number of floor exercises, aerobics
            and stretching exercises are done in the gymnasium to ensure the
            physical well-being of the students.
          </p>
        </div>

        {/* ===== RIGHT IMAGE SLIDER ===== */}
        <div className="relative w-full h-[460px] rounded-lg overflow-hidden shadow-lg">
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

export default SportsPAge;
