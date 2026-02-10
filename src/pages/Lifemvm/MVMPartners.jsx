import React from "react";
import overviewImg from "../../assets/images/m-MVMPartners.jpg";
import { Link } from "react-router-dom";

const partners = [
  {
    name: "Bharath Scout & Guide",
    img: "/Images/Partners1.jpg",
    label: "Bharath Scout & Guide",
  },
  {
    name: "Spellbee",
    img: "/Images/Partners2.jpg",
    label: "Spellbee Communication Language Partner",
  },
  {
    name: "Tinydrops",
    img: "/Images/Partners3.jpg",
    label: "Tinydrops G.K. Partner",
  },
  {
    name: "Extramarks",
    img: "/Images/Partners4.png",
    label: "Extramarks Smart Classroom Partner",
  },
  {
    name: "Cambridge",
    img: "/Images/Partners5.jpg",
    label: "Cambridge English Assessment",
  },
  {
    name: "Hindi Prachar Sabha",
    img: "/Images/Partners6.jpg",
    label: "Hindi Prachar Sabha Examinations",
  },
  {
    name: "XSEED",
    img: "/Images/Partners7.jpg",
    label: "Xseed KG Curriculum Partner",
  },
  {
    name: "Writewiz",
    img: "/Images/Partners8.jpg",
    label: "Writewiz Handwriting Partner",
  },
  {
    name: "Moral Culture",
    img: "/Images/Partners9.jpg",
    label: "Moral Culture Partner",
  },
  {
    name: "My School Guru",
    img: "/Images/Partners10.jpg",
    label: "My School Guru Communication Partner",
  },
];

const MVMPartners = () => {
  return ( 
    <>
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
              MVM Partners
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
           MVM PARTNERS
          </span>
        </div>
      </div> 
   
    <div className="max-w-7xl mx-auto px-6 md:px-16 py-16">

      {/* ================= TITLE ================= */}
      <h2 className="text-3xl md:text-4xl font-bold text-red-600 mb-4">
        MVM Partners
      </h2>

      <p className="text-gray-700 leading-relaxed max-w-4xl mb-12">
        School partnerships hold significant potential for supporting teachers
        to enhance students’ development and attainment through developing a
        broad and balanced curriculum and offering unique educational
        opportunities. The partners in MVM help all educational settings benefit
        by sharing their knowledge, experience and resources, so that we
        receive better learning outcomes for the students. Our MVM partners are:
      </p>

      {/* ================= GRID ================= */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10">
        {partners.map((item, index) => (
          <div
            key={index}
            className="bg-gray-100 shadow-lg rounded-lg overflow-hidden text-center hover:shadow-xl transition"
          >
            {/* Logo */}
            <div className="bg-white p-6 flex items-center justify-center h-[180px]">
              <img
                src={item.img}
                alt={item.name}
                className="max-h-full max-w-full object-contain"
              />
            </div>

            {/* Bottom Label */}
            <div className="bg-blue-700 text-white text-sm font-semibold py-3 px-2">
              {item.label}
            </div>
          </div>
        ))}
      </div>

    </div>
     </>
  );
};

export default MVMPartners;
