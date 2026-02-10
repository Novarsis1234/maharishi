import React, { useState } from "react";
import overviewImg from "../../assets/images/m-Health.jpg";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";

const facilities = [
  {
    img: "/Images/health1.jpg",
    title: "Pollution Free Campus",
  },
  {
    img: "/Images/health2.jpg",
    title: "Health check-ups",
  },
  {
    img: "/Images/health3.jpg",
    title: "On Call Doctor Facility",
  },
  {
    img: "/Images/health4.jpg",
    title: "Student Temperature Check up",
  },
  {
    img: "/Images/health5.jpg",
    title: "RO Purifier Water",
  },
  {
    img: "/Images/health6.jpg",
    title: "Clean Cafeteria",
  },
  {
    img: "/Images/health7.jpg",
    title: "Washroom",
  },
];

const ITEMS_PER_VIEW = 4;

const Health = () => {
  const [index, setIndex] = useState(0);

  const prevSlide = () => {
    setIndex((prev) =>
      prev === 0 ? facilities.length - ITEMS_PER_VIEW : prev - 1
    );
  };

  const nextSlide = () => {
    setIndex((prev) =>
      prev >= facilities.length - ITEMS_PER_VIEW ? 0 : prev + 1
    );
  };
  return (
    <>
      <div className="relative w-full h-[260px] md:h-[380px] lg:h-[450px] overflow-hidden">
        <img
          src={overviewImg}
          alt="School Overview"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 "></div>

        <div className="absolute inset-0 flex items-center px-6 md:px-16">
          <div className="flex items-center gap-4">
            <span className="w-1 h-12 bg-red-600"></span>
            <h1 className="text-white text-3xl md:text-4xl lg:text-5xl font-bold">
              Health & Hygienic
            </h1>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 md:px-16 pt-6">
        <div className="flex justify-end text-sm font-medium">
          <Link to="/" className="text-gray-600 hover:text-red-600 transition">
            HOME
          </Link>
          <span className="mx-2 text-gray-400">/</span>
          <span className="text-red-600 font-semibold">HEALTH & HYGIENIC</span>
        </div>
      </div>

      {/* ================= CONTENT SECTION ================= */}
      <div className="max-w-7xl mx-auto px-6 md:px-16 py-12 grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* LEFT CONTENT (SCROLLABLE) */}
        <div className="h-[500px] overflow-y-auto pr-4 border-r scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-200">
          

          <h2 className="text-3xl font-bold text-red-600 mb-4">
            Health & Hygienic
          </h2>
          
          <p className="text-gray-700 leading-relaxed mb-6">
            A healthy child will lead to a healthy nation. MVM ensures
            life-long, positive, hygienic behaviour in the children to be
            pursued in order to be healthy. Students are also encouraged to do
            yoga and exercises for a healthy body, mind and soul.
          </p>
          
          {/* ================= STUDENT CENTRIC APPROACH ================= */}
          <h3 className="text-2xl font-bold text-blue-600 mt-10 mb-4">
            Pollution free campus
          </h3>

          <p className="text-gray-700 leading-relaxed mb-6">
            Maharishi Vidya Mandir believes in a student-centric approach to
            learning. Each student is given personalized attention through one
            to one mentoring. The classroom reflects a personal touch through
            paintings, quotations, art and crafts, making it an amicable
            environment for joyful learning.One of the most distinguishing
            features of MVM is that our campus is situated away from pollution
            in a serene setting. The campus is pollution free since the use of
            plastic is completely prohibited on campus in order to promote a
            safe lifestyle. The paper burning are strictly forbidden and We have
            decided to recycle all of the campus paper waste. Students formed an
            environment club to raise concern and awareness about environmental
            conservation.
          </p>

          <h3 className="text-2xl font-bold text-blue-600 mt-10 mb-4">
            Health check-ups
          </h3>

          <p className="text-gray-700 leading-relaxed mb-6">
            The school ensures that the students get the routine health check-up
            such as eye, dental, ENT and a general health check-up done .
          </p>

          <h3 className="text-2xl font-bold text-blue-600 mt-10 mb-4">
            On Call Doctor Facility
          </h3>

          <p className="text-gray-700 leading-relaxed mb-6">
            Realizing the importance of wellness of students to ensure
            uninterrupted learning, Our MVM school has arranged full time well
            experienced and qualified nurses and a doctor on call. A well
            equipped dispensary is fitted with required medical equipment’s. The
            nurses have access to everything they need along with the medicines
            to ensure the well being of our students and staff
          </p>

          {/* ================= FLIPPED CLASSROOM ================= */}
          <h3 className="text-2xl font-bold text-blue-600 mt-10 mb-4">
            Student Temperature Check up
          </h3>

          <p className="text-gray-700 leading-relaxed mb-6">
            Our school children's health & welfare is ensured by MVM School. The
            temperature of the students is taken every morning when they arrive
            at school and again when they leave in the evening.
          </p>

          {/* ================= PEER LEARNING ================= */}
          <h3 className="text-2xl font-bold text-blue-600 mt-10 mb-4">
            RO Water Purifier
          </h3>

          <p className="text-gray-700 leading-relaxed mb-6">
            Reverse Osmosis water purification plant has been installed. The
            water purification plant kills all bacteria and viruses that are
            harmful to one's health from the water. The filtration process also
            eliminates chemicals from the water, leaving it clean, pure, and
            safe to drink.The entire system is automated and filtered drinking
            water is available to all of our students at all times of the day
            through a sufficient number of taps.
          </p>

          {/* ================= SMART CLASS CLASSROOM ================= */}
          <h3 className="text-2xl font-bold text-blue-600 mt-10 mb-4">
            Clean Cafeteria
          </h3>

          <p className="text-gray-700 leading-relaxed mb-6">
            The cafeteria features a spacious, large and hygienic eating place.
            The seating has been immaculately designed to keep the cafeteria
            hassle free during rush hours.
          </p>

          <h3 className="text-2xl font-bold text-blue-600 mt-10 mb-4">
            Washrooms
          </h3>

          <p className="text-gray-700 leading-relaxed mb-6">
            The hygiene of the washrooms is maintained by the MVM Care taker or
            the cleaning staff who tirelessly work towards keeping the washrooms
            impeccably clean.
          </p>
        </div>

        {/* RIGHT IMAGE */}
        <div className="w-full h-[500px] overflow-hidden rounded-xl shadow-lg">
          <img
            src="/Images/health.jpg"
            alt="MVM Campus"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* cards  */}
      <div className="max-w-7xl mx-auto px-6 md:px-16 py-14 relative">
        {/* LEFT BUTTON */}
        <button
          onClick={prevSlide}
          className="absolute left-2 top-1/2 -translate-y-1/2 z-10 bg-white shadow-lg rounded-full p-2 hover:bg-gray-100"
        >
          <ChevronLeft size={28} />
        </button>

        {/* RIGHT BUTTON */}
        <button
          onClick={nextSlide}
          className="absolute right-2 top-1/2 -translate-y-1/2 z-10 bg-white shadow-lg rounded-full p-2 hover:bg-gray-100"
        >
          <ChevronRight size={28} />
        </button>

        {/* SLIDER */}
        <div className="overflow-hidden">
          <div
            className="flex gap-6 transition-transform duration-500"
            style={{
              transform: `translateX(-${index * (100 / ITEMS_PER_VIEW)}%)`,
            }}
          >
            {facilities.map((item, i) => (
              <div
                key={i}
                className="min-w-[25%] bg-white shadow-md rounded-lg overflow-hidden"
              >
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-[260px] object-cover"
                />
                <div className="p-4 text-center font-medium">{item.title}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Health;
