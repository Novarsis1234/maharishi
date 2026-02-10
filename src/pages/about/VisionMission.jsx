import React from 'react';
import overviewImg from "../../assets/images/m-vision.jpg";
import { Link } from "react-router-dom";

const VisionMission = () => {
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
              Vision & Mission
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
          <span className="text-red-600 font-semibold">Vision & Mission</span>
        </div>
      </div> 

      {/* vision & mission  */}
        <div className="max-w-7xl mx-auto px-6 md:px-16 py-16">

      {/* ===== VISION ===== */}
      <h2 className="text-4xl font-semibold text-red-600 mb-4">
        Vision
      </h2>

      <p className="text-black font-semibold leading-relaxed mb-12">
        Maharishi Vidya Mandir stimulates a safe learning environment with
        innovative and responsive teaching thereby aspiring for academic
        excellence and holistic growth. The school makes the students lifelong
        learners, ensure their total brain functioning and enable them to
        unfold their full creative potential to enjoy healthy, happy and
        successful lives..
      </p>

      {/* ===== MISSION ===== */}
      <h2 className="text-4xl font-semibold text-red-600 mb-4">
        Mission
      </h2>

      <p className="text-black font-semibold leading-relaxed">
        The School strives to improve the performance of the students every year
        in such a way that at least 40% of the students get into high profile
        institutions and other reputed institutions. It ensures to improve the
        students' physical and mental health through physical fitness
        programmes. Transcendental Meditation, Yoga and pranayama make the
        learning environment happy and peaceful.
      </p>

    </div>
 </>
  );
}

export default VisionMission;
