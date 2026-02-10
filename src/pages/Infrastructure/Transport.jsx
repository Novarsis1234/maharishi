import React, { useState, useEffect } from "react";
import overviewImg from "../../assets/images/m-transport.jpg";
import { Link } from "react-router-dom";
import { FaFilePdf, FaDownload } from "react-icons/fa";
import {
  FaBus,
  FaUserTie,
  FaFemale,
  FaMapMarkedAlt,
  FaCommentDots,
  FaSignInAlt,
} from "react-icons/fa";

// Slider Images (5)
const sliderImages = [
  "/Images/transport1.jpg",
  "/Images/transport2.jpg",
  "/Images/transport3.jpg",
  "/Images/transport4.png",
  "/Images/transport5.jpg",
]; 

const routes = [
  { title: "Bus No 1 - Cuddalore O.T", file: "/Images/TransportRoute1.pdf" },
  { title: "Bus Route 2 - Cuddalore - Thirupapuliyur", file: "/Images/TransportRoute2.pdf" },
  { title: "Bus Route 3 - Cuddalore Beach Road", file: "/Images/TransportRoute3.pdf" },

  { title: "Bus Route 5 - Kirumambakkam", file: "/Images/TransportRoute5.pdf" },
  { title: "Bus Route 6 - Kariyamputhur", file: "/Images/TransportRoute6.pdf" },
  { title: "Bus Route 7 - Cuddalore - Pathirikuppam", file: "/Images/TransportRoute8.pdf" },

  { title: "Bus Route 9 - Thennambakkam", file: "/Images/TransportRoute9.pdf" },
  { title: "Bus Route 11 - Cuddalore - Manjakuppam", file: "/Images/TransportRoute10.pdf" },
  { title: "Bus Route 12 - Cuddalore - Beach Road", file: "/Images/TransportRoute11.pdf" },

  { title: "Bus Route 13 - Cuddalore - Manjakuppam", file: "/Images/TransportRoute12.pdf" },
  { title: "Bus Route 14 - Cuddalore - Pathirikuppam", file: "/Images/TransportRoute13.pdf" },
  { title: "Bus Route 15 - Karikalambakkam", file: "/Images/TransportRoute14.pdf" },

  { title: "Bus Route 16 - Pondy-Laswspet", file: "/pdfs/route16.jpg" },
];

const safetyData = [
  { no: 1, icon: <FaUserTie />, title: "Experienced Drivers" },
  { no: 2, icon: <FaBus />, title: "Brand New Vehicles" },
  { no: 3, icon: <FaFemale />, title: "Female Conductors" },
  { no: 4, icon: <FaMapMarkedAlt />, title: "Live Tracking" },
  { no: 5, icon: <FaCommentDots />, title: "Stoppage Alert" },
  { no: 6, icon: <FaSignInAlt />, title: "Entry & Exit Alert" },
];

const Transport = () => {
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
              Transport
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
          <span className="text-red-600 font-semibold">TRANSPORT</span>
        </div>
      </div>

      {/* ================= CONTENT SECTION ================= */}
      <div className="max-w-7xl mx-auto px-6 md:px-16 py-14 grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        {/* ===== LEFT TEXT ===== */}
        <div>
          <h2 className="text-3xl font-bold text-red-600 mb-4">Transport</h2>
          <p className="text-gray-700 leading-relaxed mb-8">
            We prioritize brand new vehicles with GPS facilities to students all
            over Pondicherry, Bahour and Cuddalore at an affordable rate and
            they are linked to the school app. First and foremost, we priorities
            protection. There is a stoppage warning and parents can monitor
            their children's movements while on the school bus. In our school
            bus, we have female caretakers. The Entry & Exit warning allows tthe
            parents to drop their children off at boarding points and pick them
            up at alighting points on time and without hassle.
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

      {/* icons  */}
       <div className="max-w-7xl mx-auto px-6 md:px-16 py-20">

      {/* ===== HEADING ===== */}
      <div className="inline-block bg-red-700 text-yellow-300 px-6 py-3 rounded-md font-bold text-xl tracking-wide mb-14">
        TRANSPORT SAFETY MEASURES
      </div>

      {/* ===== LINE ===== */}
      <div className="relative">
        <div className="absolute top-5 left-0 right-0 h-[2px] bg-red-700"></div>

        {/* ===== ITEMS ===== */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-10 relative z-10">

          {safetyData.map((item) => (
            <div key={item.no} className="flex flex-col items-center text-center">

              {/* NUMBER */}
              <div className="w-10 h-10 rounded-full bg-yellow-300 text-red-700 font-bold flex items-center justify-center mb-4">
                {item.no}
              </div>

              {/* ICON CIRCLE */}
              <div className="w-20 h-20 rounded-full border-4 border-yellow-300 bg-white flex items-center justify-center text-red-700 text-3xl shadow-md">
                {item.icon}
              </div>

              {/* LABEL */}
              <div className="mt-4 bg-yellow-200 text-red-700 px-4 py-2 rounded-md font-semibold text-sm">
                {item.title.toUpperCase()}
              </div>

            </div>
          ))}

        </div>
      </div>
    </div>  

    {/* routes  */} 
     <div className="max-w-7xl mx-auto px-6 md:px-16 py-16">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

        {routes.map((item, index) => (
          <a
            key={index}
            href={item.file}
            target="_blank"
            rel="noopener noreferrer"
            className="group block bg-gray-200 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition"
          >
            {/* IMAGE / BACKGROUND */}
            <div
              className="h-[220px] bg-cover bg-center relative grayscale"
              style={{ backgroundImage: "url('/Images/transportbanner.jpg')" }}
            >
              {/* HOVER BORDER */}
              <div className="absolute inset-3 border border-transparent group-hover:border-white transition"></div>

              {/* PDF ICON */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-20 h-20 rounded-full bg-red-600 flex items-center justify-center text-white text-3xl shadow-lg">
                  <FaFilePdf />
                </div>
              </div>
            </div>

            {/* TITLE BAR */}
            <div className="bg-red-600 text-white px-4 py-3 flex items-center justify-between text-sm font-semibold">
              <span>{item.title}</span>
              <FaDownload />
            </div>
          </a>
        ))}

      </div>
    </div>
    </div> 
  );
};

export default Transport;
