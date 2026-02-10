import React from "react";
import overviewImg from "../../assets/images/m-classroom.jpg";
import { Link } from "react-router-dom";

const Classroom = () => {
  return (
    <>
      {/* ================= TOP BANNER ================= */}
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
              Classroom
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
          <span className="text-red-600 font-semibold">CLASSROOM</span>
        </div>
      </div>

      {/* ================= CONTENT SECTION ================= */}
      <div className="max-w-7xl mx-auto px-6 md:px-16 py-12 grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* LEFT CONTENT (SCROLLABLE) */}
        <div className="h-[500px] overflow-y-auto pr-4 border-r scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-200">
          <h2 className="text-3xl font-bold text-red-600 mb-4">Classroom</h2>

          {/* ================= STUDENT CENTRIC APPROACH ================= */}
          <h3 className="text-2xl font-bold text-blue-600 mt-10 mb-4">
            Student-centric Approach
          </h3>

          <p className="text-gray-700 leading-relaxed mb-6">
            Maharishi Vidya Mandir believes in a student-centric approach to
            learning. Each student is given personalized attention through one
            to one mentoring. The classroom reflects a personal touch through
            paintings, quotations, art and crafts, making it an amicable
            environment for joyful learning.
          </p>

          <p className="text-gray-700 leading-relaxed mb-6">
            The school encourages enquiry-based instruction and peer learning.
            In the primary classes, most of the teaching-learning process is
            through play-way method or game-based learning. Special attention is
            given to individual students through the multi-sensory approach of
            teaching.
          </p>

          <p className="text-gray-700 leading-relaxed mb-6">
            As students enter the Secondary level and move on to the Higher
            Secondary level, a stronger focus is placed on experiential
            learning. Students obtain in-depth knowledge through hands-on
            activities. Classroom teaching is imparted through debates,
            discussions, and brainstorming. Content-focused role plays are
            conducted to create meaningful learning.
          </p>

          {/* ================= FLIPPED CLASSROOM ================= */}
          <h3 className="text-2xl font-bold text-blue-600 mt-10 mb-4">
            Flipped Classroom
          </h3>

          <p className="text-gray-700 leading-relaxed mb-6">
            Flipped classroom learning is one of the teaching processes
            employed, as the school believes students have an equal role in
            expanding their learning horizon. With teachers acting as
            facilitators, students are given opportunities to research and
            strengthen their learning.
          </p>

          {/* ================= PEER LEARNING ================= */}
          <h3 className="text-2xl font-bold text-blue-600 mt-10 mb-4">
            Peer Learning
          </h3>

          <p className="text-gray-700 leading-relaxed mb-6">
            Peer learning is actively encouraged, enabling students to
            collaborate and apply newly acquired knowledge in the classroom.
            Differentiated instruction is implemented whenever required to meet
            individual learning needs.
          </p>

          {/* ================= SMART CLASS CLASSROOM ================= */}
          <h3 className="text-2xl font-bold text-blue-600 mt-10 mb-4">
            Smart Class Classroom
          </h3>

          <p className="text-gray-700 leading-relaxed mb-6">
            Technology is firmly embedded in the curriculum, providing students
            with a high-tech approach to learning. Each classroom is equipped
            with a Smart Board and access to Moodle, which contains a wide range
            of books, magazines, articles, research materials, and e-resources.
          </p>

          <p className="text-gray-700 leading-relaxed mb-6">
            Tools and resources for teachers are made available through an
            integrated classroom system with Extra Marks support. Curriculum
            implementation is meticulously planned and strictly adhered to,
            ensuring consistency and quality in teaching-learning practices.
          </p>
        </div>

        {/* RIGHT IMAGE */}
        <div className="w-full h-[500px] overflow-hidden rounded-xl shadow-lg">
          <img
            src="/Images/m-classroom.jpg"
            alt="MVM Campus"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
      {/* ================= IMAGE GALLERY ================= */}
      <div className="max-w-7xl mx-auto px-6 md:px-16 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { img: "/Images/classroom1.jpg", title: "CAMFORTABLE DOUBLE DESH" },
            { img: "/Images/classroom2.jpg", title: "SPACIOUS AND GOOD VENTILATION CLASSROOM" },
            {
              img: "/Images/classroom3.jpg",
              title: "CCTV AND SPEAKER",
            },

            {
              img: "/Images/classroom4.jpg",
              title: "STUDENT INDIVIDUAL BOOK",
            },
            {
              img: "/Images/classroom5.jpg",
              title: "SMART CLASSROOM WITH ANDROID T.V. ",
            },
            {
              img: "/Images/classroom6.jpg",
              title: "2 WAY ENTRANCE",
            },

           

           
          ].map((item, index) => (
            <div
              key={index}
              className="relative group h-[260px] overflow-hidden rounded-lg shadow-lg cursor-pointer bg-black"
            >
              {/* IMAGE (DEFAULT VIEW) */}
              <img
                src={item.img}
                alt={item.title}
                className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500 group-hover:opacity-0"
              />

              {/* DEFAULT TEXT (BOTTOM – WITHOUT HOVER) */}
              <div className="absolute inset-0 flex items-end p-5 group-hover:opacity-0 transition duration-300">
                <h3 className="text-white text-lg font-semibold leading-snug">
                  {item.title}
                </h3>
              </div>

              {/* HOVER BLUE CARD (LIKE 1st IMAGE) */}
              <div className="absolute inset-0 bg-blue-800 opacity-0 group-hover:opacity-100 transition duration-500 p-6">
                {/* WHITE BORDER FRAME */}
                <div className="w-full h-full border border-white p-6 flex items-start">
                  <h3 className="text-white text-xl font-semibold leading-snug">
                    {item.title}
                  </h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Classroom;
