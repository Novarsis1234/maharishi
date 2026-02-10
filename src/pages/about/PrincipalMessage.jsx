import React from 'react';
import overviewImg from "../../assets/images/m-principal.png";
import principalImg from "../../assets/images/principalImage.jpg"; 
import { Link } from "react-router-dom";

const PrincipalMessage = () => {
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
             Principal's Message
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
          <span className="text-red-600 font-semibold">Principal's Message</span>
        </div>
      </div> 

      {/* massage  */}
      <div className="max-w-7xl mx-auto px-6 md:px-16 py-16">

    

      {/* ===== MAIN CONTENT ===== */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">

        {/* ===== LEFT TEXT ===== */}
        <div>
          <h1 className="text-4xl font-semibold text-red-600 mb-6">
            Principal&apos;s Message
          </h1>

          <p className="text-black leading-relaxed mb-6 text-justify">
            The current generation of students face an ever-changing world with
            a whole new set of challenges to overcome addiction to gadgets, lack
            of interest in education, less interest on values like gratitude,
            respecting elders etc. Education, apart from providing the
            knowledge to achieve academic excellence also needs to equip them
            with varied skills to navigate these challenges and contribute
            meaningfully to society.
          </p>

          <p className="text-black leading-relaxed mb-6 text-justify">
            At Maharishi Vidya Mandir - Pondicherry, we are confident that with
            our highly trained staff, our unique curriculum and a diverse range
            of extra-curricular activities, our students will come out as
            skilled individuals who will not only be strong academically but
            also be creative, critical thinkers and lifelong learners who will
            succeed in their own lives and also contribute in uplifting our
            society.
          </p>

          <p className="text-black leading-relaxed mb-6 text-justify">
            During this crucial time, support of parents plays a vital role of
            constantly motivating, monitoring, having empathy, practising
            hygienic food habits, engaging them through physical activities
            etc.
          </p>

          <p className="text-black leading-relaxed mb-8 text-justify">
            At this juncture, I seek your fullest support to join hands with us
            to travel smoothly towards the success path of the children. Thank
            you.
          </p>

          <p className="text-black leading-relaxed mb-10">
            Thank you for your support.
          </p>

          {/* ===== SIGNATURE ===== */}
          <p className="font-bold text-black">
            Jayaganapathy. E
          </p>
          <p className="font-semibold text-black">
            Principal
          </p>
        </div>

        {/* ===== RIGHT IMAGE ===== */}
        <div className="w-full">
          <img
            src={principalImg}
            alt="Principal"
            className="w-full h-auto rounded-md shadow-lg"
          />
        </div>

      </div>
    </div>
  </>
  );
}

export default PrincipalMessage;
