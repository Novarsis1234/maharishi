import React from "react";
import overviewImg from "../../assets/images/career.jpg";
import careerImg from "../../assets/images/career-culture-img.jpg"; // 👈 right side image
import { Link } from "react-router-dom";

const Carrier = () => {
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
      <div className="max-w-7xl mx-auto px-6 md:px-16 pt-6">
        <div className="flex justify-end text-sm font-medium">
          <Link to="/" className="text-gray-600 hover:text-red-600 transition">
            HOME
          </Link>
          <span className="mx-2 text-gray-400">/</span>
          <span className="text-red-600 font-semibold">CAREERS</span>
        </div>
      </div>

      {/* ================= WE ARE HIRING SECTION ================= */}
      <div className="max-w-7xl mx-auto px-6 md:px-16 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* LEFT CONTENT */}
          <div>
            <h2 className="text-4xl font-bold text-red-600 mb-6">
              We are Hiring
            </h2>

            <p className="text-gray-700 mb-4 leading-relaxed">
              Maharishi Vidya Mandir, Puducherry, is a chain of institution for
              Maharishi Vidya Mandir Group of Schools in Chennai.
            </p>

            <p className="text-gray-700 mb-4 leading-relaxed">
              Maharishi is a growing organisation. Those interested in being
              considered for present or future requirements within the
              institution may send their resumes to:
            </p>

            <p className="text-red-600 font-semibold mb-4">
              jobs.mvmpndy@gmail.com
            </p>

            <p className="text-gray-700 mb-4">
              <strong>For career related queries contact :</strong>{" "}
              <span className="text-red-600 font-semibold">
                job.mvmpndy@gmail.com
              </span>{" "}
              or{" "}
              <span className="text-red-600 font-semibold">
                8903370863
              </span>
            </p>

            <p className="italic font-semibold text-black mb-6">
              *Note: All the Applicants must mention their DOB on resume.
            </p>

            <Link
              to={"/carrierapply"}
              className="inline-block bg-orange-500 text-white px-6 py-3 rounded-md font-semibold hover:bg-orange-600 transition"
            >
              Apply Now
            </Link>
          </div>

          {/* RIGHT IMAGE */}
          <div className="rounded-lg overflow-hidden shadow-lg">
            <img
              src={careerImg}
              alt="Career Opportunities"
              className="w-full h-full object-cover"
            />
          </div>

        </div>
      </div>
    </>
  );
};

export default Carrier;
