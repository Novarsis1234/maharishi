import React, { useState } from "react";
import overviewImg from "../../assets/images/m-safety.jpg";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";

const facilities = [
  {
    img: "/Images/safety1.jpg",
    title: "Female Staff",
  },
  {
    img: "/Images/safety2.jpg",
    title: "RFID Card",
  },
  {
    img: "/Images/safety3.jpg",
    title: "CCTV Camera",
  },
  {
    img: "/Images/safety4.jpg",
    title: "Security Controlled Entry & Exit",
  },
  {
    img: "/Images/safety5.jpg",
    title: "Trained Security Guard",
  },
  {
    img: "/Images/safety6.jpg",
    title: "Fire Compliance",
  },
 
];

const ITEMS_PER_VIEW = 4;

const Safety = () => {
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
              Safety & Security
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
          <span className="text-red-600 font-semibold">SAFETY & SECURITY</span>
        </div>
      </div>

      {/* ================= CONTENT SECTION ================= */}
      <div className="max-w-7xl mx-auto px-6 md:px-16 py-12 grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* LEFT CONTENT (SCROLLABLE) */}
        <div className="h-[500px] overflow-y-auto pr-4 border-r scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-200">
          <h2 className="text-3xl font-bold text-red-600 mb-4">
            Safety & Security
          </h2>

          <p className="text-gray-700 leading-relaxed mb-6">
            Maharishi Vidya Mandir is committed to provide a safe and secure
            learning environment for all the students. Each and every nook and
            corner of the school is safety enabled and has a contingency plan in
            case of any emergency.
          </p>

          {/* ================= STUDENT CENTRIC APPROACH ================= */}
          <h3 className="text-2xl font-bold text-blue-600 mt-10 mb-4">
            FEMALE STAFF
          </h3>

          <p className="text-gray-700 leading-relaxed mb-6">
            Our MVM staff motivates, inspires and encourages a new generation of
            learners, guiding them to make a good difference in the world. Our
            faculty encourages students to be enthusiastic about studying and
            recognizes the value of lifelong learning. We provide educational
            and social guidance to students, as well as referring them to
            specialists when necessary.We also adhere to the highest quality
            standards and use the most up-to-date teaching methods.
          </p>

          <h3 className="text-2xl font-bold text-blue-600 mt-10 mb-4">
            RFID ATTENDANCE
          </h3>

          <p className="text-gray-700 leading-relaxed mb-6">
            The school ensures that the students get the routine health check-up
            such as eye, dental, ENT and a general health check-up done .MVM has
            a well-functioning RFID attendance system that ensures the daily
            operations of the school and the safety of the students. An RFID tag
            will be issued to each student to wear. There is less concern about
            the students' safety since information about their arrival at the
            gate in the morning and departure in the evening is registered and
            transmitted to the parents. Parents have peace of mind because all
            information are transmitted to them through SMS and mobile apps,
            allowing them to concentrate on their jobs.
          </p>

          <h3 className="text-2xl font-bold text-blue-600 mt-10 mb-4">
            FIRE COMPLIANCE
          </h3>

          <p className="text-gray-700 leading-relaxed mb-6">
            There are fire extinguishers installed in different locations of
            each floor. Regular fire drills are conducted to train the children
            on keeping themselves safe at the time of a fire.
          </p>

          {/* ================= FLIPPED CLASSROOM ================= */}
          <h3 className="text-2xl font-bold text-blue-600 mt-10 mb-4">CCTV</h3>

          <p className="text-gray-700 leading-relaxed mb-6">
            The entire school is under CCTV surveillance. Every corner of the
            school is closely monitored through the cameras.
          </p>

          {/* ================= PEER LEARNING ================= */}
          <h3 className="text-2xl font-bold text-blue-600 mt-10 mb-4">
            TRAINED SECURITY GUARDS
          </h3>

          <p className="text-gray-700 leading-relaxed mb-6">
            There are security guards who are allotted different gates of the
            school, to restrict entry of unknown people without appointments, to
            the school premise. No child or staff can leave the school without
            an out pass.
          </p>


        </div>

        {/* RIGHT IMAGE */}
        <div className="w-full h-[500px] overflow-hidden rounded-xl shadow-lg">
          <img
            src="/Images/safety.jpg"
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

export default Safety;
