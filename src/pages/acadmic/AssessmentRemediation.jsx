import React from 'react';
import overviewImg from "../../assets/images/m-Assessment.jpg";
import { Link } from "react-router-dom";

const AssessmentRemediation = () => {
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
{/* LEFT CONTENT (SCROLLABLE) */}
<div className="h-[500px] overflow-y-auto pr-4 border-r scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-200">
  
  {/* ===== MAIN HEADING ===== */}
  <h2 className="text-3xl font-bold text-red-600 mb-4">
    Assessment & Remediation
  </h2>

  <p className="text-gray-700 leading-relaxed mb-6">
    The assessment process at MVM includes various tests at the class level,
    projects within the class and houses, as well as evaluation of each child’s
    work. All these are graded and assessed digitally through MAMS (MVM Academic
    Management System).
  </p>

  {/* ===== KNOWLEDGE POOLING ===== */}
  <h3 className="text-2xl font-bold text-blue-600 mt-8 mb-3">
    Knowledge Pooling
  </h3>

  <p className="text-gray-700 leading-relaxed mb-6">
    MAMS also facilitates the process of knowledge pooling, where all the
    questions asked by teachers across various subjects are documented in
    digital format along with their solutions. This serves as a knowledge
    repository that remains with the school.
  </p>

  <p className="text-gray-700 leading-relaxed mb-6">
    There are two periodic assessments and two terminal assessments in a term.
    The school strongly believes that no child should be put under pressure in
    the name of assessment. Except for the two periodic and terminal
    assessments, no other assessment dates or portions are shared with parents
    to avoid unnecessary pressure on the child.
  </p>

  <p className="text-gray-700 leading-relaxed mb-6">
    Assessment is primarily meant to identify learning gaps and take corrective
    measures to improve a student’s understanding. If any child requires
    remediation, the school makes every effort to support the child during
    school hours.
  </p>

  <p className="text-gray-700 leading-relaxed">
    In extraordinary situations, with parental consent, teachers extend their
    support beyond school hours. Remedial teachers and a counsellor are also
    available to help address students’ learning difficulties and emotional
    needs.
  </p>

</div>



        {/* RIGHT IMAGE */}
        <div className="w-full h-[500px] overflow-hidden rounded-xl shadow-lg">
          <img
            src="/Images/assessmentImages.jpg"
            alt="MVM Campus"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </div>
  );
}

export default AssessmentRemediation;
