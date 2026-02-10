import React from "react";
import overviewImg from "../../assets/images/m-valuesbanner.png";
import { Link } from "react-router-dom";

const Values = () => {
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
              Motto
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
          <span className="text-red-600 font-semibold">Motto</span>
        </div>
      </div>

      {/* contant  */}
      {/* ===== 1. COMPUTER LAB (Text Left | Image Right) ===== */} 
      <div className="max-w-7xl mx-auto px-6 md:px-16 py-14 space-y-20">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center"> 
        <div>
          <h2 className="text-3xl font-bold text-red-600 mb-4">SCHOOL MOTTO</h2>
          <p className="text-gray-700 leading-relaxed">
            Knowledge is structured in consciousness means consciousness
            constitutes knowledge..... “If we want complete knowledge we should
            have a state of consciousness which is most comprehensive. The
            expanded, unbounded state of consciousness should be established and
            then on the basis, whatever knowledge is gained will be true and
            complete. Because that non-changing field of pure consciousness does
            not change and because it is unbounded, knowledge will always be
            complete, comprehensive and non-changing. Then the knowledge will be
            true. Truth is that which never changes. Only incomplete knowledge
            changes. Complete, decisive, full knowledge gained on the level of
            pure consciousness never changes. This is what we aim at when we
            say: “Knowledge is structured in consciousness”
          </p>
        </div>

        <img
          src="/Images/value1.jpg"
          alt="Computer Lab"
            className="w-full h-[340px] object-contain rounded-lg shadow-lg "
        />
      </div>

      {/* ===== 2. JUNIOR SCIENCE LAB (Image Left | Text Right) ===== */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        <img
          src="/Images/value2.jpg"
          alt="Junior Science Lab"
          className="w-full h-[340px] object-contain rounded-lg shadow-lg "

        />

        <div>
          <h2 className="text-3xl font-bold text-red-600 mb-4">SCHOOL LOGO</h2>
          <p className="text-gray-700 leading-relaxed">
            The Emblem of the School is very significant, it tells the whole
            story of human life. The tree here is the tree of knowledge with
            varied branches of diversified faculties and the roots denote the
            consciousness, the ultimate source of life "Water the root and enjoy
            the fruit" - His Holiness Maharishi's Principle.
          </p>
        </div>
      </div>
      </div>
    </>
  );
};

export default Values;
