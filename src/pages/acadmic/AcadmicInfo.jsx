import React from "react";
import overviewImg from "../../assets/images/m-calander.jpg";
import { Link } from "react-router-dom";

const AcadmicInfo = () => {
  return (
    <>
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
              ACADEMIC INFO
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
          <span className="text-red-600 font-semibold">ACADEMIC INFO</span>
        </div>
      </div>

      {/* ================= ACADEMIC CALENDAR ================= */}
      <div className="max-w-7xl mx-auto px-6 md:px-16 py-16">
        {/* HEADING */}
        <h2 className="text-3xl font-bold text-red-600 mb-6">
          Academic Calendar
        </h2>

        {/* CALENDAR EMBED */}
        <div className="w-full overflow-hidden rounded-xl shadow-lg border">
          <iframe
            src="https://calendar.google.com/calendar/embed?src=xxxxxx@group.calendar.google.com&ctz=Asia/Kolkata&mode=MONTH&showTitle=0"
            width="100%"
            height="650"
            frameBorder="0"
            scrolling="no"
            title="Academic Calendar"
          ></iframe>
        </div>
      </div>
    </>
  );
};

export default AcadmicInfo;
