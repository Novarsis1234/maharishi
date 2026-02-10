import React from "react";
// import overviewImg from "../../assets/images/ecabanner.jpg";
import { Link } from "react-router-dom";

const activities = [
  { name: "Taekwondo", icon: "/Images/eca1.jpg" },
  { name: "Skating", icon: "/Images/eca2.jpg" },
  { name: "Archery", icon: "/Images/eca3.jpg" },
  { name: "Art & Craft", icon: "/Images/eca4.jpg" },

  { name: "Chess", icon: "/Images/eca5.jpg" },
  { name: "Classical Dance", icon: "/Images/eca6.jpg" },
  { name: "Gymnastics", icon: "/Images/eca7.jpg" },
  { name: "Vocal Music", icon: "/Images/eca8.jpg" },

  { name: "Keyboard", icon: "/Images/eca9.jpg" },
  { name: "Western Dance", icon: "/Images/eca10.jpg" },
  { name: "Drums", icon: "/Images/eca11.jpg" },
  { name: "Robotics", icon: "/Images/eca12.jpg" },

   { name: "Sepak takraw", icon: "/Images/eca13.jpg" },
  { name: "Skip Ropping", icon: "/Images/eca14.jpg" },
  { name: "School Band", icon: "/Images/eca15.jpg" },
  { name: "Silamban", icon: "/Images/eca16.jpg" },
];

const ExtraCurriculur = () => {
  return (
    <>
      {/* ================= TOP BANNER ================= */}
      <div className="relative w-full h-[260px] md:h-[380px] lg:h-[450px] overflow-hidden">
        <img
          // src={overviewImg}
          alt="Auditorium & Cafeteria"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/30"></div>

        <div className="absolute inset-0 flex items-center px-6 md:px-16">
          <div className="flex items-center gap-4">
            <span className="w-1 h-12 bg-red-600"></span>
            <h1 className="text-white text-3xl md:text-4xl lg:text-5xl font-bold">
              Extra Curriculur Activities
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
          <span className="text-red-600 font-semibold"> ECA</span>
        </div>
      </div> 

      {/* text  */}
       <div className="max-w-7xl mx-auto px-6 md:px-16 py-14">

      {/* ===== HEADING ===== */}
      <h2 className="text-3xl md:text-4xl font-bold text-red-600 mb-4">
        Extra Curriculur Activities
      </h2>

      {/* ===== INTRO ===== */}
      <p className="text-gray-800 leading-relaxed mb-6">
        While studies are important, non-academic activities are equally
        important for the healthy development of the students. At MVM School,
        our focus is on developing students that are good in both sports and
        activities. Our school is equipped to offer sports, music, and other
        non-academic activities. With this, we maximize the students’ passion.
      </p>

      {/* ===== BENEFITS TITLE ===== */}
      <h3 className="text-blue-700 font-bold text-lg mb-3">
        Benefits
      </h3>

      {/* ===== BENEFITS PARAGRAPHS ===== */}
      <div className="space-y-5 text-gray-800 leading-relaxed">

        <p>
          Extracurricular activities allow the children to learn something that
          could stay with them for a lifetime, those activities instil key
          skills and personality traits that can be helpful in other walks of
          life. Whereas sports are key to developing teamwork, leadership, and
          problem-solving skills. A musical instrument requires perseverance,
          hand-eye coordination and above all creativity. These are skills that
          provide continued benefits long after their education is completed.
        </p>

        <p>
          Children who participate in extracurricular activities have been
          found to have a beneficial impact on important academic outcomes such
          as reading, math achievement and course grades, as well as
          problem-solving skills, memory, creativity, and critical thinking.
        </p>

        <p>
          Away from the classroom, it’s a great way for the students to
          socialise with their peers while doing something they all enjoy.
          This gives the students a chance to develop their social skills,
          meet new friends and become more confident communicating in groups.
        </p>

        <p>
          Extracurricular activities can also aid in the development of
          self-esteem and confidence which are the essential tools for
          positive mental health and well-being. ECA also provides a fantastic
          tool for the students to develop critical time management skills.
        </p>

        <p>
          We believe that the lessons learnt from participating in
          extracurricular activities will help students with getting a job or
          just living their life to the maximum.
        </p>

      </div>

    </div>
    <div className="max-w-7xl mx-auto px-6 md:px-16 py-16">
      
      {/* ===== GRID ===== */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-8">
        {activities.map((item, index) => (
          <div
            key={index}
            className="bg-[#f2ede8] p-4 shadow-md hover:shadow-xl transition"
          >
            {/* ICON BOX */}
            <div className="bg-[#3b3bd1] flex items-center justify-center h-40">
              <img
                src={item.icon}
                alt={item.name}
                className="w-20 h-20"
              />
            </div>

            {/* TITLE */}
            <div className="bg-[#003c9e] text-white text-center py-3 font-semibold">
              {item.name}
            </div>
          </div>
        ))}
      </div>

    </div>
    </>
  );
};

export default ExtraCurriculur;
