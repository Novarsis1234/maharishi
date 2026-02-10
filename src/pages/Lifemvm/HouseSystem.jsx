import React from "react";
import overviewImg from "../../assets/images/m-HouseSystem.jpg";
import { Link } from "react-router-dom";

const houses = [
  {
    title: "House Name",
    subtitle: "Red House",
    image: "/Images/house1.jpg", // Gryffindor style
    bg: "bg-red-700",
  },
  {
    title: "House Name",
    subtitle: "Blue House",
    image: "/Images/house2.jpg", // Ravenclaw style
    bg: "bg-blue-700",
  },
  {
    title: "House Name",
    subtitle: "Green House",
    image: "/Images/house3.jpg", // Slytherin style
    bg: "bg-green-700",
  },
  {
    title: "House Name",
    subtitle: "Yellow House",
    image: "/Images/house4.jpg", // Hufflepuff style
    bg: "bg-yellow-600",
  },
];

const HouseSystem = () => {
  return (
    <>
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
              House System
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
          <span className="text-red-600 font-semibold">HOUSE SYSTEM</span>
        </div>
      </div>

      {/* ================= TOP SECTION ================= */}
      <div className="max-w-7xl mx-auto px-6 md:px-16 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          {/* LEFT CONTENT */}
          <div>
            <h2 className="text-3xl font-bold text-red-600 mb-4">
              House System
            </h2>

            <p className="text-gray-700 leading-relaxed mb-4">
              The House System is the pillar on which the very working of the
              school is based, it instils co-operation, honesty, empathy and
              creates a sense of camaraderie and dentity in the students.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              The four houses in Maharishi Vidya Mandir are denoted by the four
              colours Red, Blue, Green and Yellow respectively. When the houses
              are combined together they form the inevitable MVM Students, the
              leaders of the future.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              Together these houses form the core of the school and each house
              competes with the other in various academic and sports activities
              held in the school. The winning houses obtain points which are
              calculated at the end of the year and the overall winner is
              awarded a running trophy.
            </p>
          </div>

          {/* RIGHT IMAGE */}
          <div className="w-full h-[420px] overflow-hidden rounded-lg shadow-lg">
            <img
              src="/Images/house.jpg"
              alt="School Library"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 md:px-16 py-14">
        {/* ===== GRID ===== */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {houses.map((house, index) => (
            <div
              key={index}
              className="bg-white shadow-lg rounded-lg overflow-hidden text-center hover:shadow-xl transition"
            >
              {/* IMAGE */}
              <div className="h-[300px] overflow-hidden">
                <img
                  src={house.image}
                  alt={house.subtitle}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* TITLE */}
              <div className="py-4">
                <h3 className="font-semibold text-sm text-gray-700">
                  {house.title}
                </h3>
              </div>

              {/* COLOR BAR */}
              <div className={`${house.bg} text-white py-3`}>
                <p className="text-sm font-semibold">{house.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default HouseSystem;
