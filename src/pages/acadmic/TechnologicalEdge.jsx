import React from 'react';
import overviewImg from "../../assets/images/m-Technological.jpg";
import { Link } from "react-router-dom";

const TechnologicalEdge = () => {
  return (
    <div>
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
             Technological Edge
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
          <span className="text-red-600 font-semibold">TECHNOLOGICAL EDGE</span>
        </div>
      </div>

      {/* ================= CONTENT SECTION ================= */}
      <div className="max-w-7xl mx-auto px-6 md:px-16 py-12 grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* LEFT CONTENT (SCROLLABLE) */}
     {/* LEFT CONTENT (SCROLLABLE) */}
<div className="h-[500px] overflow-y-auto pr-4 border-r scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-200">
  <h2 className="text-3xl font-bold text-red-600 mb-4">
    Technological Edge
  </h2>

  <p className="text-gray-700 leading-relaxed mb-6">
    Digital technology and IT are effectively integrated in the curriculum at
    various levels, which gives the students ample opportunities to learn and
    explore.
  </p>

  {/* ================= DIGI BOARD ================= */}
  <h3 className="text-2xl font-bold text-blue-600 mt-8 mb-3">
    Digi Board
  </h3>
  <p className="text-gray-700 leading-relaxed mb-6">
    Each class has a well-equipped Android TV and system.
  </p>

  {/* ================= MY SCHOOLGURU ================= */}
  <h3 className="text-2xl font-bold text-blue-600 mt-8 mb-3">
    My Schoolguru
  </h3>
  <p className="text-gray-700 leading-relaxed mb-6">
    My Schoolguru is a student and staff database that provides access to almost
    all verticals related to school with updated data. It is an Enterprise
    Resource Planning (ERP) package that connects non-academic and academic
    reports of every child.
  </p>

  <p className="text-gray-700 leading-relaxed mb-6">
    It gives a 360-degree view of a student’s performance and provides live,
    up-to-date data on the status of the student, helping parents and staff take
    appropriate decisions and measures.
  </p>

  {/* ================= MAMS ================= */}
  <h3 className="text-2xl font-bold text-blue-600 mt-8 mb-3">
    MAMS (Maharishi Academic Management System)
  </h3>
  <p className="text-gray-700 leading-relaxed mb-6">
    MAMS is developed to track students’ academic records and automate the
    generation of report cards based on individual skills and abilities. The
    system calculates outputs as per pre-designed school formats.
  </p>

  <p className="text-gray-700 leading-relaxed mb-6">
    It provides graphical representations of achievements and individual goal
    settings and helps monitor the growth of each child through weekly, monthly,
    and summative assessments. Parents can access report cards and provide timely
    intervention.
  </p>

  {/* ================= E-RESOURCES ================= */}
  <h3 className="text-2xl font-bold text-blue-600 mt-8 mb-3">
    E-Resources
  </h3>
  <p className="text-gray-700 leading-relaxed mb-6">
    Integrated Classroom from Extramarks is used by the school to provide tools
    and resources for teachers, enhancing teaching effectiveness.
  </p>

  {/* ================= E-PAYMENT ================= */}
  <h3 className="text-2xl font-bold text-blue-600 mt-8 mb-3">
    E-Payment
  </h3>
  <p className="text-gray-700 leading-relaxed">
    Online payment facilities through debit cards, credit cards, and net banking
    are available. All payments including tuition fees, admission fees, and
    examination fees are made through e-payment. The school promotes a
    completely cashless transaction system.
  </p>
</div>


        {/* RIGHT IMAGE */}
        <div className="w-full h-[500px] overflow-hidden rounded-xl shadow-lg">
          <img
            src="/Images/technologicaledge.jpg"
            alt="MVM Campus"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </div>
  );
}

export default TechnologicalEdge;
