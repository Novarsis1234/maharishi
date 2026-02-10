import React from "react";
import overviewImg from "../../assets/images/carrierAPPLy-banner-acedmics.jpg";
import { Link } from "react-router-dom";

const CarrierApply = () => {
  return (
    <>
      {/* ================= TOP BANNER ================= */}
      <div className="relative w-full h-[260px] md:h-[380px] lg:h-[450px] overflow-hidden">
        <img
          src={overviewImg}
          alt="Careers"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/30"></div>

        <div className="absolute inset-0 flex items-center px-6 md:px-16">
          <div className="flex items-center gap-4">
            <span className="w-1 h-12 bg-red-600"></span>
            <h1 className="text-white text-3xl md:text-4xl lg:text-5xl font-bold">
              CAREERS
            </h1>
          </div>
        </div>
      </div>

      {/* ================= BREADCRUMB ================= */}
      <div className="max-w-7xl mx-auto px-6 md:px-16 pt-6 ">
        <div className="flex justify-end text-sm font-medium">
          <Link to="/" className="text-gray-600 hover:text-red-600 transition">
            HOME
          </Link>
          <span className="mx-2 text-gray-400">/</span>
          <span className="text-red-600 font-semibold">CAREERS</span>
        </div>
      </div>
   
    <div className="min-h-screen bg-gradient-to-b from-[#0b3a67] to-[#05294a] py-16 px-4">
      <div className="max-w-3xl mx-auto bg-white rounded-lg shadow-xl p-8">

        {/* ================= TITLE ================= */}
        <h2 className="text-2xl font-bold text-center mb-8">
          Job Application Form
        </h2>

        {/* ================= PERSONAL DETAILS ================= */}
        <h3 className="text-blue-600 font-semibold border-b-2 border-blue-600 mb-4">
          Personal Details
        </h3>

        <div className="grid grid-cols-1 gap-4">
          <input className="input" placeholder="Full Name *" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          <input className="input" placeholder="Email *" />
          <input className="input" placeholder="Phone *" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
          <input className="input" placeholder="Alternate Phone" />
          <input type="date" className="input" />
          <select className="input">
            <option>Gender *</option>
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </select>
        </div>

        <textarea
          className="input mt-4"
          rows="3"
          placeholder="Current Address"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
          <input className="input" placeholder="City *" />
          <input className="input" placeholder="State *" />
          <input className="input" placeholder="Pincode *" />
        </div>

        {/* ================= EDUCATION & EXPERIENCE ================= */}
        <h3 className="text-blue-600 font-semibold border-b-2 border-blue-600 mt-8 mb-4">
          Education & Experience
        </h3>

        <input className="input" placeholder="Highest Qualification *" />
        <input className="input mt-4" placeholder="Specialization" />
        <input className="input mt-4" placeholder="University" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          <input className="input" placeholder="Graduation Year *" />
          <input className="input" placeholder="Experience (Years) *" />
        </div>

        <input className="input mt-4" placeholder="Current Employer" />
        <input className="input mt-4" placeholder="Current Position" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
          <input className="input" placeholder="Current CTC (₹)" />
          <input className="input" placeholder="Expected CTC (₹)" />
          <input className="input" placeholder="Notice Period" />
        </div>

        {/* ================= JOB DETAILS ================= */}
        <h3 className="text-blue-600 font-semibold border-b-2 border-blue-600 mt-8 mb-4">
          Job Details
        </h3>

        <input className="input" placeholder="Position Applying For *" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          <select className="input">
            <option>Job Type *</option>
            <option>Full Time</option>
            <option>Part Time</option>
            <option>Contract</option>
          </select>

          <select className="input">
            <option>Preferred Location *</option>
            <option>Puducherry</option>
            <option>Chennai</option>
          </select>
        </div>

        <textarea
          className="input mt-4"
          rows="3"
          placeholder="Message (Optional)"
        />

        {/* ================= ATTACHMENTS ================= */}
        <h3 className="text-blue-600 font-semibold border-b-2 border-blue-600 mt-8 mb-4">
          Attachments
        </h3>

        <div className="mt-3">
          <label className="block text-sm mb-1">Upload Photo (JPG/PNG)</label>
          <input type="file" className="input" />
        </div>

        <div className="mt-4">
          <label className="block text-sm mb-1">Upload Resume (PDF only)</label>
          <input type="file" className="input" />
        </div>

        {/* ================= VERIFICATION ================= */}
        <h3 className="text-blue-600 font-semibold border-b-2 border-blue-600 mt-8 mb-4">
          Verification
        </h3>

        <div className="flex items-start gap-3 mt-4">
          <input type="checkbox" />
          <p className="text-sm">
            I confirm that all the above details provided by me are true to the
            best of my knowledge.
          </p>
        </div>

        {/* ================= SUBMIT ================= */}
        <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-md font-semibold mt-8 transition">
          Submit Application
        </button>
      </div>

      {/* ================= INPUT STYLE ================= */}
      <style>
        {`
          .input {
            width: 100%;
            border: 1px solid #cbd5e1;
            padding: 10px 12px;
            border-radius: 4px;
            outline: none;
          }
          .input:focus {
            border-color: #2563eb;
          }
        `}
      </style>
    </div> 
     </>
  );
};

export default CarrierApply;
