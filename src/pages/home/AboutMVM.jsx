import React from "react";
import { Link } from "react-router-dom";
import campusImg from "../../assets/images/about-mvm-img.jpg"; 
// ⬆️ image ka exact path yahan change kar sakte ho

const AboutMVM = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 md:px-16 py-16">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

        {/* ================= LEFT IMAGE ================= */}
        <div className="w-full h-full">
          <img
            src={campusImg}
            alt="Maharishi Vidya Mandir"
            className="w-full h-full object-cover rounded-md"
          />
        </div>

        {/* ================= RIGHT CONTENT ================= */}
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-red-600 mb-6">
            Maharishi Vidya Mandir School <br /> (CBSE)
          </h2>

          <p className="text-gray-700 leading-relaxed mb-8 text-sm md:text-base">
            There are 40 plus branches in Tamil Nadu and about 75000 students
            studying in our group schools. Most of the students, who studied in
            M.V.M schools, have got admission into various professional courses
            offered by prestigious institutions located in India and abroad.
            <br /><br />
            Since Transcendental meditation, Yoga and Pranayama are integral part
            of our curriculum, the students who study, develop a calm and
            composed attitude and move towards their goal with ease.
          </p>

          {/* ================= BUTTON WITH LINK ================= */}
          <Link
            to="/about/history-of-the-school"
            className="inline-block bg-red-600 text-white px-6 py-3 text-sm font-semibold hover:bg-red-700 transition"
          >
            Read More
          </Link>
        </div>

      </div>
    </div>
  );
};

export default AboutMVM;
