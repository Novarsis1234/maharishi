import React from "react";
import overviewImg from "../../assets/images/schoolhistory.jpg";
import { Link } from "react-router-dom";

const SchoolHistory = () => {
  return (
    <>
      {/* banner  */}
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
              School History
            </h1>
          </div>
        </div>
      </div>
      {/* image  */}
      <div className="max-w-7xl mx-auto px-6 md:px-16 pt-6">
        <div className="flex justify-end text-sm font-medium">
          <Link to="/" className="text-gray-600 hover:text-red-600 transition">
            HOME
          </Link>
          <span className="mx-2 text-gray-400">/</span>
          <span className="text-red-600 font-semibold">School History</span>
        </div>
      </div>

      {/* text  */}
      <div className="max-w-7xl mx-auto px-6 md:px-16 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          {/* LEFT CONTENT */}
          <div>
            <h2 className="text-3xl font-bold text-red-600 mb-4">
             Maharishi Vidya Mandir
            </h2>

            <p className="text-gray-700 leading-relaxed mb-4">
              Maharishi Vidya Mandir Puducherry started functioning from
              February 2020. It is situated in lush green surrounding and in a
              pollution free environment .It meets the parents’ expectation of
              blending traditional value-based education with the modern
              technology assisted learning and assessment tools. This is
              imperative in the fast-changing world. To meet the present
              challenges, technology comes in the aid of the teachers and
              students to make the teaching learning process simpler and easier.
              The concept has evolved over a period of time with right minded
              people and we make it a reality with guidance of experts from MVM
              Chetpet which has an excellent track record of 38 years in the
              field of providing quality education to its students. With the
              hand holding of MVM Chetpet we are progressing and we believe in
              Maharishi Mahesh Yogi's philosophy "Knowledge is Structured in
              Consciousness.
            </p>
          </div>

          {/* RIGHT IMAGE */}
          <div className="w-full h-[520px] overflow-hidden rounded-lg shadow-lg">
            <img
              src="/Images/schoolhistory.jpg"
              alt="School Library"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default SchoolHistory;
