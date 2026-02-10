import React from "react";
import overviewImg from "../../assets/images/m-EnhancedCurriculum.jpg";
import principalImg from "../../assets/images/curriculumpic.jpg";
import { Link } from "react-router-dom";

const EnhancedCurriculum = () => {
  return (
    <>
      {/* banner  */}
      <div className="relative w-full h-[360px] md:h-[380px] lg:h-[550px] overflow-hidden">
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
              Enhanced Curriculum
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
          <span className="text-red-600 font-semibold">
            ENHANCED CURRICULUM
          </span>
        </div>
      </div>

      {/* massage  */}
      <div className="max-w-7xl mx-auto px-6 md:px-16 py-16">
        {/* ===== MAIN CONTENT ===== */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          {/* ===== LEFT TEXT ===== */}
          <div>
            <h1 className="text-4xl font-semibold text-red-600 mb-6">
              Enhanced Curriculum
            </h1>

            <p className="text-black leading-relaxed mb-6 text-justify">
              Apart from CBSE and NCERT, Maharishi Vidya Mandir has developed
              its own curriculum and offers a wide array of exposure in subjects
              related to life skills which will not only help in leading a happy
              life, but also become a person of substance.
            </p>

            <p className="text-black leading-relaxed mb-6 text-justify">
              MVM believes that attainment of high standards of literacy,
              numeracy and general academic performance is in no small part
              because the students are happy at school and fully involved in
              their wider possibilities of life.
            </p>

            <p className="text-black leading-relaxed mb-6 text-justify">
              It is important for the school therefore that the curriculum
              continues to develop in a way that it not only enhances the formal
              academic programmes, but also provides a complete 360 degree
              holistic educational experience for the children. MVM continually
              works to upgrade and improve the curriculum via exciting Enhanced
              Curriculum Programs such as MVM Transcendental & Meditation – Yoga
            </p>

            <p className="text-black leading-relaxed mb-8 text-justify">
              MVM Happiness – MVM Happiness is yet another life skill subject
              that talks about contentment, which leads to happiness in life.
              The main aim of this subject is to find a purpose in life which
              leads to the attainment of happiness and come to terms with the
              environment one is in and strengthen the personality.
            </p>

            
          </div>

          {/* ===== RIGHT IMAGE ===== */}
          <div className="w-full">
            <img
              src={principalImg}
              alt="Principal"
              className="w-full h-[550px] rounded-md shadow-lg"
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default EnhancedCurriculum;
