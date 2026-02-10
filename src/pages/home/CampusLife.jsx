import React from "react";

const campusData = [
  {
    title: "ADVANCED LABS",
    text: `With equipment sourced from the most preferred vendors globally,
    MVM labs are on par with the finest in the world. Collaborative research
    infrastructure enables Centers of Excellence (CoEs).`,
    img: "/Images/lab.jpg",
  },
  {
    title: "SMART CLASSROOMS",
    text: `MVM classrooms deploy state-of-the-art technology like smart boards,
    audio visuals, PPTs and interactive modules for effective learning.`,
    img: "/Images/classroom.jpg",
  },
  {
    title: "WELL-STOCKED LIBRARY",
    text: `Stocked with thousands of books and eBook catalogues, the MVM
    library is a hallowed precinct for learning.`,
    img: "/Images/library.jpg",
  },
];

const CampusLife = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-16">

      {/* ================= TITLE ================= */}
      <h2 className="text-center text-3xl font-bold text-red-600 mb-4">
        Campus Life
      </h2>

      <p className="text-center text-gray-700 max-w-4xl mx-auto mb-12">
        MVM is home to state-of-the-art infrastructure for learning and recreation.
        All modern facilities provided to students reinforce that education can
        be a richly rewarding experience.
      </p>

      {/* ================= GRID ================= */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {campusData.map((item, index) => (
          <div
            key={index}
            className="relative group overflow-hidden shadow-lg cursor-pointer"
          >
            {/* Image */}
            <img
              src={item.img}
              alt={item.title}
              className="w-full h-[300px] object-cover"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-white p-6 flex flex-col justify-end transition-all duration-300 group-hover:bg-blue-700">
              <h3 className="text-lg font-bold mb-2 group-hover:text-white">
                {item.title}
              </h3>

              <p className="text-sm text-gray-700 leading-relaxed group-hover:text-white">
                {item.text}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* ================= ARROWS (Optional UI) ================= */}
      <div className="flex justify-between mt-8 text-gray-400 text-2xl">
        <span className="cursor-pointer hover:text-blue-600">←</span>
        <span className="cursor-pointer hover:text-blue-600">→</span>
      </div>
    </div>
  );
};

export default CampusLife;
