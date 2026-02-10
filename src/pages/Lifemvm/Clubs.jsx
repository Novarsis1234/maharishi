import React from "react";
import overviewImg from "../../assets/images/m-clubs.jpg";
import { Link } from "react-router-dom";


const Clubs = () => {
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
            Clubs & Traditional Games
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
          <span className="text-red-600 font-semibold">CLUBS & TRADITIONAL GAMES</span>
        </div>
      </div>
    <div className="max-w-7xl mx-auto px-6 md:px-16 py-14">

      {/* ===== TOP DESCRIPTION ===== */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

        {/* ===== LEFT CONTENT ===== */}
        <div>
          <p className="text-gray-700 leading-relaxed mb-4">
            Club activities help students develop sense of unity and teamwork,
            learning how to work with others in reaching the same goals. They
            help learners develop social skills. Club activities give the
            students practical training which they require in day to day life
            and encourage the students to display their talent.
          </p>

          <p className="text-gray-700 leading-relaxed mb-4">
            The goal of MVM is to provide holistic education by balancing
            academics with extracurricular activities. MVM widen the intellect
            beyond the classroom teaching through club activities related to
            Art and Crafts, Literary, Science, Social and Math. The students and
            teachers regularly channelize their creative energies through
            competitions and contests through Service Movements held at
            internal and external levels.
          </p>

          <p className="text-gray-700 leading-relaxed mb-8">
            MVM students are able to discover that they can actually be
            productive and successful in many other ways outside the
            classroom. This boosts their level of confidence and their sense
            of independence.
          </p>

          {/* ===== CLUB ACTIVITY ===== */}
          <h3 className="text-red-600 text-xl font-semibold mb-4">
            Club Activity
          </h3>

          <ul className="space-y-2 text-gray-800">
            {[
              "Tamil - Literary Club",
              "English - Literary Club",
              "Hindi - Literary Club",
              "French - Literary Club",
              "Math Club",
              "Science Club",
              "Social Science Club",
              "Computer Science Club",
            ].map((item, index) => (
              <li key={index} className="flex items-center gap-3">
                <span className="text-red-500">✔</span>
                {item}
              </li>
            ))}
          </ul>

          {/* ===== TRADITIONAL GAMES ===== */}
          <h3 className="text-red-600 text-xl font-semibold mt-8 mb-4">
            Traditional Games
          </h3>

          <ul className="space-y-2 text-gray-800">
            {[
              "Kichi Kichi Thambalam",
              "Kair Ezhuthal",
              "Unthi Para",
              "7 kal Yari panthu",
              "Kabadi",
              "Kair Attam (Skipping)",
              "Pallanguzhi",
              "Kitti Pul",
              "Pambaram",
              "Thayam",
              "Kattai Kal",
              "Uthi thallu",
            ].map((item, index) => (
              <li key={index} className="flex items-center gap-3">
                <span className="text-red-500">✔</span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* ===== RIGHT IMAGES ===== */}
        <div className="space-y-6">
          <img
            src="/Images/clubs1.jpg"
            alt="Club Activity"
            className="w-full h-[1000px] object-cover rounded-lg shadow-lg"
          />

        
        </div>
      </div>
    </div> 
     </>
  );
};

export default Clubs;
