import React from "react";
import overviewImg from "../../assets/images/m-sport.jpg";
import { Link } from "react-router-dom";

const Sports = () => {
  return (
    <>
      {/* ================= TOP BANNER ================= */}
      <div className="relative w-full h-[260px] md:h-[380px] lg:h-[550px] overflow-hidden">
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
              Sports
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
          <span className="text-red-600 font-semibold">SPORTS</span>
        </div>
      </div>

      {/* ================= TOP SECTION ================= */}
      <div className="max-w-7xl mx-auto px-6 md:px-16 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          {/* LEFT CONTENT */}
          <div>
            <h2 className="text-3xl font-bold text-red-600 mb-4">Sports</h2>

            <p className="text-gray-700 leading-relaxed mb-4">
              MVM puts a strong emphasis on physical development and sports. Our
              sports curriculum is structured to help students develop their
              strength, speed, endurance, agility, flexibility, coordination and
              balance, among other abilities. Our sports facilities are designed
              to be extremely functional with comfortable user facilities and
              the capacity to expand as required. Furthermore, the
              infrastructure meets all of the criteria for hosting national and
              international sporting events.   The school has a large play area,
              as well as a skating rink and nets. Every student is encouraged to
              join at least one school-sponsored sports team. Our physical
              education teachers are young and enthusiastic with a lot of sports
              experience. The school ensures that all the students of the school
              appreciate and understand the importance of physical education.
            </p>

           
          </div>

          {/* RIGHT IMAGE */}
          <div className="w-full h-[420px] overflow-hidden rounded-lg shadow-lg">
            <img
              src="/Images/sport.jpg"
              alt="School Library"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* gallery  */}
      <div className="max-w-7xl mx-auto px-6 md:px-16 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { img: "/Images/sport1.jpg", title: "TABLE TENNIS" },
            { img: "/Images/sport2.jpg", title: "CARROM" },
            {
              img: "/Images/sport3.jpg",
              title: "KHO KHO",
            },

            {
              img: "/Images/sport4.jpg",
              title: "HAND BALL",
            },
            {
              img: "/Images/sport5.jpg",
              title: "FOOTBALL",
            },
            {
              img: "/Images/sport6.jpg",
              title: "SCOUT AND GUIDES",
            },

            {
              img: "/Images/sport7.jpg",
              title: "CRICKET",
            },
            { img: "/Images/sport8.jpg", title: "SKATING AREA" },
            { img: "/Images/sport9.jpg", title: "VOLLEY BALL" },

            { img: "/Images/sport10.jpg", title: "BALL BADMINTON" },
            {
              img: "/Images/sport11.jpg",
              title: "ATHLETICS",
            },
            { img: "/Images/sport12.jpg", title: "CHESS" },

           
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

export default Sports;
