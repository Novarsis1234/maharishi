import React from "react";
import overviewImg from "../../assets/images/m-Parenting.jpg";
import { Link } from "react-router-dom";

const Parenting = () => {
  return (
    <div>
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
              Parenting with Parents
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
          <span className="text-red-600 font-semibold">
            PARENTING WITH PARENTS
          </span>
        </div>
      </div>

      {/* ================= CONTENT SECTION ================= */}
      <div className="max-w-7xl mx-auto px-6 md:px-16 py-12 grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* LEFT CONTENT (SCROLLABLE) */}
        <div className="h-[500px] overflow-y-auto pr-4 border-r scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-200">
          <h2 className="text-3xl font-bold text-red-600 mb-4">
            Parenting with Parents
          </h2>

          <p className="text-gray-700 leading-relaxed mb-6">
            Maharishi Vidya Mandir believes that parents are an integral part of
            a child’s 360 degree development and therefore ensures their
            participation at all levels and is open to suggestions posed by
            them. There are various means through which MVM ensures parental
            participation.
          </p>

          {/* ================= STUDENT CENTRIC APPROACH ================= */}
          <h3 className="text-2xl font-bold text-blue-600 mt-10 mb-4">
            Parents Teacher Meetings
          </h3>

          <p className="text-gray-700 leading-relaxed mb-6">
            Parents–teacher meetings play a vital and an integral part in a
            child’s academic and personal growth. MVM holds 4 PTMs annually to
            cater to the needs of the children.
          </p>

          <h3 className="text-2xl font-bold text-blue-600 mt-10 mb-4">
            Parents Orientation
          </h3>

          <p className="text-gray-700 leading-relaxed mb-6">
            Parents are invited for an orientation program in the beginning of
            every new session, where the planner is distributed and discussed.
            The new initiative and plans to be included in the curriculum are
            also laid out for the parents to comprehend and clarify doubts about
            the new session.
          </p>

          <h3 className="text-2xl font-bold text-blue-600 mt-10 mb-4">
            My Schoolguru App
          </h3>

          <p className="text-gray-700 leading-relaxed mb-6">
            The My Schoolguru app keeps the parents updated on the child’s
            attendance, performance, gives notices and circulars and facilitates
            in fee payment. Every child has a unique ID which is shared with the
            parents along with a password to log in the My Schoolguru App.
          </p>

          {/* ================= FLIPPED CLASSROOM ================= */}
          <h3 className="text-2xl font-bold text-blue-600 mt-10 mb-4">
            Class Observation by Parents
          </h3>

          <p className="text-gray-700 leading-relaxed mb-6">
            School also invites parents to observe classes being taken in their
            child’s classroom. This is done with a view to provide parents with
            a perspective of how the children are taught in the class and also
            how the children behave during a class. The school also invites
            suggestions for improvement from the parents.
          </p>

        
        </div>

        {/* RIGHT IMAGE */}
        <div className="w-full h-[500px] overflow-hidden rounded-xl shadow-lg">
          <img
            src="/Images/parents.jpg"
            alt="MVM Campus"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </div>
  );
};

export default Parenting;
