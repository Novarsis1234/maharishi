import React from "react";
import overviewImg from "../../assets/images/m-overview.jpg";
import { Link } from "react-router-dom";

const Overview = () => {
  return (
    <>
      {/* ================= TOP BANNER ================= */}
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
              Overview
            </h1>
          </div>
        </div>
      </div> 
      {/* ================= BREADCRUMB ================= */}
<div className="max-w-7xl mx-auto px-6 md:px-16 pt-6">
  <div className="flex justify-end text-sm font-medium">
    <Link
      to="/"
      className="text-gray-600 hover:text-red-600 transition"
    >
      HOME
    </Link>
    <span className="mx-2 text-gray-400">/</span>
    <span className="text-red-600 font-semibold">
      OVERVIEW
    </span>
  </div>
</div>


      {/* ================= CONTENT SECTION ================= */}
      <div className="max-w-7xl mx-auto px-6 md:px-16 py-12 grid grid-cols-1 md:grid-cols-2 gap-10">

        {/* LEFT CONTENT (SCROLLABLE) */}
        <div className="h-[500px] overflow-y-auto pr-4 border-r scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-200">
          <h2 className="text-3xl font-bold text-red-600 mb-4">
            Overview
          </h2>

          <p className="text-gray-700 leading-relaxed mb-6">
            MVM is a co-educational school following CBSE curriculum. 2 acres lush
            green campus provides the innovative learning environment needed to
            grow great leaders. Our highly qualified, committed and experienced
            staff spends real time with students in order to foster mutual
            confidence and esteem, which improves the classroom experience.
          </p>

          <ul className="space-y-4 text-blue-700 font-medium">
            <li>• Colourful and Spacious Classrooms with Good Teacher - Student Ratio.</li>
            <li>• Digital Classrooms with Android T.V to provide visual content for each lesson.</li>
            <li>• HI-Tech Computer Lab with HI-Speed Internet to compile and run program according to the curriculum.</li>
            <li>• Well stocked and Digital Library to supplement classroom activities and information.</li>
            <li>• Well-equipped Math lab, Science lab, language lab and robotics lab.</li>
            <li>• A well-stocked playroom with a soft base for Kinder Garten kids.</li>
            <li>• Montessori kits to learn concepts through play way method.</li>
            <li>• Outdoor Play Park setup to improve physical health.</li>
            <li>• Spacious Playground with skating ring and indoor sports room.</li>
            <li>• 750 seats A/C indoor function hall for activities and sports.</li>
          </ul>
        </div>

        {/* RIGHT IMAGE */}
        <div className="w-full h-[500px] overflow-hidden rounded-xl shadow-lg">
          <img
            src="/Images/m-overview.jpg"
            alt="MVM Campus"
            className="w-full h-full object-cover"
          />
        </div>

      </div>
      {/* ================= IMAGE GALLERY ================= */}
<div className="max-w-7xl mx-auto px-6 md:px-16 py-14">
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

    {[
      { img: "/Images/overview1.jpg", title: "LUSH GREEN CAMPUS" },
      { img: "/Images/overview2.jpg", title: "KG BLOCK" },
      { img: "/Images/overview3.jpg", title: "COLOURFUL KINDERGARTEN CLASSROOM" },

      { img: "/Images/overview4.jpg", title: "SPACIOUS CLASSROOM WITH GOOD TEACHER - STUDENT RATIO" },
      { img: "/Images/overview5.jpg", title: "DIGITAL CLASSROOM WITH ANDROID T.V" },
      { img: "/Images/overview6.jpg", title: "HI-TECH COMPUTER LAB WITH HI-SPEED INTERNET" },

      { img: "/Images/overview7.jpg", title: "SOFT FLOOR KINDERGARTEN PLAYROOM" },
      { img: "/Images/overview8.jpg", title: "INDOOR SPORTS HALL-1" },
      { img: "/Images/overview9.jpg", title: "INDOOR SPORTS HALL-2" },

      { img: "/Images/overview10.jpg", title: "OUT DOOR PLAY AREA" },
      { img: "/Images/overview11.jpg", title: "750 SEATER INDOOR A/C AUDITORIUM" },
      { img: "/Images/overview12.jpg", title: "HYGIENIC CANTEEN" },

      { img: "/Images/overview13.jpg", title: "WELL STOCKED LIBRARY AND DIGITAL LIBRARY" },
      { img: "/Images/overview14.jpg", title: "SCIENCE LAB" },
      { img: "/Images/overview15.jpg", title: "MATH LAB" },

      { img: "/Images/overview16.jpg", title: "SKATING RING AREA" },
      { img: "/Images/overview17.jpg", title: "DANCE HALL" },
      { img: "/Images/overview18.png", title: "ROBOTICS LAB" },
    ].map((item, index) => (
   <div
  key={index}
  className="relative group h-[260px] overflow-hidden rounded-lg shadow-lg cursor-pointer bg-black"
>
  {/* IMAGE (DEFAULT VIEW) */}
  <img
    src={item.img}
    alt={item.title}
    className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500 group-hover:opacity-0"
  />

  {/* DEFAULT TEXT (BOTTOM – WITHOUT HOVER) */}
  <div className="absolute inset-0 flex items-end p-5 group-hover:opacity-0 transition duration-300">
    <h3 className="text-white text-lg font-semibold leading-snug">
      {item.title}
    </h3>
  </div>

  {/* HOVER BLUE CARD (LIKE 1st IMAGE) */}
  <div className="absolute inset-0 bg-blue-800 opacity-0 group-hover:opacity-100 transition duration-500 p-6">
    
    {/* WHITE BORDER FRAME */}
    <div className="w-full h-full border border-white p-6 flex items-start">
      <h3 className="text-white text-xl font-semibold leading-snug">
        {item.title}
      </h3>
    </div>

  </div>
</div>

    ))}

  </div>
</div>

    </>
  );
};

export default Overview;
