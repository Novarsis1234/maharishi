import React from "react";
import overviewImg from "../../assets/images/m-whymvmbanner.jpg";
import { Link } from "react-router-dom";
import {
  FaGraduationCap,
  FaSchool,
  FaShieldAlt,
  FaUsers,
  FaTrophy,
} from "react-icons/fa";

const pillars = [
  {
    title: "Academic Excellence",
    desc: "Nurturing students to achieve academic excellence through innovative teaching methods.",
    icon: <FaGraduationCap />,
  },
  {
    title: "Best-in-class Infrastructure",
    desc: "Best-class infrastructure to support academic and co-curricular activities.",
    icon: <FaSchool />,
  },
  {
    title: "Safe Campus",
    desc: "Ensuring the safety of every child on campus through comprehensive security measures.",
    icon: <FaShieldAlt />,
  },
  {
    title: "Holistic Development",
    desc: "Learning beyond classrooms through extra-curricular activities to ensure all-round development.",
    icon: <FaTrophy />,
  },
  {
    title: "Personal Attention",
    desc: "Expert and experienced teachers who provide personal attention to each student.",
    icon: <FaUsers />,
  },
];
 
const items = [
  "Experiential Learning",
  "Unique Academic Philosophy",
  "Digital Enhanced Learning",
  "Robotics & Math Lab Kits",
  "Experienced & Trained Faculty",
  "Yoga & Meditation",
  "Health & Nutrition Programme",
  "MVM Career Foundation Programme",
  "Sports Programme",
  "Inter-disciplinary Education",
];

const Whymvm = () => { 

    const radius = 220;
    const center = 300;

  return (
    <>
      {/* ================= TOP BANNER ================= */}
      <div className="relative w-full h-[260px] md:h-[380px] lg:h-[450px] overflow-hidden">
        <img
          src={overviewImg}
          alt="Why MVM"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/20"></div>

        <div className="absolute inset-0 flex items-center px-6 md:px-16">
          <div className="flex items-center gap-4">
            <span className="w-1 h-12 bg-red-600"></span>
            <h1 className="text-white text-3xl md:text-4xl lg:text-5xl font-bold">
              Why MVM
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
          <span className="text-red-600 font-semibold">WHY MVM</span>
        </div>
      </div>

      {/* ================= 5 PILLARS SECTION ================= */}
      <div className="max-w-7xl mx-auto px-6 md:px-16 py-20">

        <h2 className="text-center text-4xl md:text-5xl font-bold text-green-600 mb-16">
          5 Pillars of MVM
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-12">

          {pillars.map((item, index) => (
            <div key={index} className="text-center">

              {/* ICON */}
              <div className="mx-auto w-28 h-28 rounded-full bg-white border-4 border-green-500 shadow-lg flex items-center justify-center text-green-600 text-4xl mb-6 relative">
                {item.icon}
                <span className="absolute -bottom-3 -right-3 w-full h-full rounded-full bg-green-500/20 -z-10"></span>
              </div>

              {/* TITLE */}
              <h3 className="text-lg font-bold text-green-700 mb-3">
                {item.title}
              </h3>

              {/* DESCRIPTION */}
              <p className="text-gray-600 text-sm leading-relaxed">
                {item.desc}
              </p>

            </div>
          ))}

        </div>
      </div> 

      {/* section round  */}
       <div className="w-full flex justify-center py-20">
      <svg width="600" height="600" viewBox="0 0 600 600">

        {/* ===== CENTER CIRCLE ===== */}
        <circle cx={center} cy={center} r="90" fill="#7CB342" />
        <text
          x={center}
          y={center}
          textAnchor="middle"
          dominantBaseline="middle"
          fill="#fff"
          fontSize="28"
          fontWeight="bold"
        >
          Why
        </text>
        <text
          x={center}
          y={center + 30}
          textAnchor="middle"
          dominantBaseline="middle"
          fill="#fff"
          fontSize="28"
          fontWeight="bold"
        >
          MVM ?
        </text>

        {/* ===== OUTER ITEMS ===== */}
        {items.map((text, index) => {
          const angle = (2 * Math.PI / items.length) * index - Math.PI / 2;
          const x = center + radius * Math.cos(angle);
          const y = center + radius * Math.sin(angle);

          return (
            <g key={index}>
              {/* LINE */}
              <line
                x1={center}
                y1={center}
                x2={x}
                y2={y}
                stroke="#7CB342"
                strokeWidth="3"
              />

              {/* OUTER CIRCLE */}
              <circle cx={x} cy={y} r="48" fill="#AED581" />
              <circle cx={x} cy={y} r="38" fill="#FFF" stroke="#FBC02D" strokeWidth="4" />

              {/* TEXT */}
              <text
                x={x}
                y={y}
                textAnchor="middle"
                dominantBaseline="middle"
                fill="#333"
                fontSize="11"
                fontWeight="600"
              >
                {text.split(" ").map((word, i) => (
                  <tspan key={i} x={x} dy={i === 0 ? 0 : 14}>
                    {word}
                  </tspan>
                ))}
              </text>
            </g>
          );
        })}

      </svg>
    </div>
    </>
  );
};

export default Whymvm;
