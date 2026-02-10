import React from 'react';
import overviewImg from "../../assets/images/m-chairman.jpg";
import { Link } from "react-router-dom";

const ChairmanMessage = () => {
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
              Chairman's Message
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
          <span className="text-red-600 font-semibold">Chairman's Message</span>
        </div>
      </div> 

      {/* text  */}
        <div className="max-w-7xl mx-auto px-6 md:px-16 py-16">

      {/* ===== BREADCRUMB ===== */}
    

      {/* ===== HEADING ===== */}
      <h1 className="text-4xl font-semibold text-red-600 mb-6">
        Chairman&apos;s Message
      </h1>

      {/* ===== CONTENT ===== */}
      <p className="text-black leading-relaxed mb-6">
        We feel a sense of honour, happiness and responsibility in being able to
        play a role in the development of children at such a fundamental level.
        We want to create the best possible learning environment aiming to
        achieve excellence in education with a global perspective. We provide a
        safe and conducive environment with all modern facilities and amenities.
      </p>

      <p className="text-black leading-relaxed mb-6">
        We at MVM Pondicherry offer a wealth of opportunities, learning
        technologies and adopt a host of teaching techniques for your ward to
        study and grow. We enable the children to think differently and be
        creative.
      </p>

      <p className="text-black leading-relaxed mb-16">
        I am glad that our teachers are also continuously trained and guided by
        a group of academicians of MVM Chennai who plan the scholastic and
        co-scholastic curriculum for our students. MVM has a reputation of
        excellence and we strive to teach our young students how to succeed in
        today&apos;s world without losing sight of values and discipline.
      </p>

      {/* ===== SIGNATURE ===== */}
      <p className="text-red-600 font-medium">
        Thiru. S. Selvamani
      </p>
      <p className="text-black font-semibold">
        Chairman
      </p>

    </div>

    </>
  );
}

export default ChairmanMessage;
