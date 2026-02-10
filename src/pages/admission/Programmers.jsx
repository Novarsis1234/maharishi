import React from 'react';
import overviewImg from "../../assets/images/m-programsbanner.jpg";
import { Link } from "react-router-dom";

const Programmers = () => {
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
             PROGRAMMES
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
          <span className="text-red-600 font-semibold">PROGRAMMES</span>
        </div>
      </div>


      {/* ================= ACADEMIC EXCELLENCE ================= */}
<div className="max-w-7xl mx-auto px-6 md:px-16 py-14">
  <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

    {/* ===== LEFT CONTENT ===== */}
    <div>
      <h2 className="text-3xl font-bold text-red-600 mb-4">
        Academic Excellence
      </h2>

      <p className="text-gray-700 leading-relaxed mb-8">
        Education in the early years is vitally important for the children to
        acquire skills. There needs a strong foundation for future learning to
        take place. We keep the students motivated, enthusiastic, interested,
        happy and stress free to ensure effective learning. We use a variety of
        learning apps with teacher created content. We want our students to
        develop skills in a creative, imaginative and original way. Each child
        will be encouraged to reach their highest potential and motivated to
        continue learning.
      </p>

      {/* ===== PROGRAM 1 ===== */}
      <div className="flex gap-4 mb-10">
        <div className="flex-shrink-0">
          <div className="w-10 h-10 rounded-full bg-red-600 text-white flex items-center justify-center font-bold">
            1
          </div>
        </div>
        <div>
          <h3 className="text-red-600 font-semibold">
            Foundational Programmes
          </h3>
          <p className="font-semibold mb-2">Pre.KG, LKG, UKG.</p>
          <ul className="list-disc pl-5 text-gray-700 space-y-1">
            <li>Nurturing curiosity and conceptual learning in the young minds.</li>
            <li>Introducing the basics of Literacy and Numeracy through practical approach.</li>
            <li>Development of comprehension skills, stamina, balance & rhythm.</li>
            <li>Real-world learning experience through creative activities and field trips.</li>
            <li>Unique curriculum for Kinesthetic learning and motor skills.</li>
            <li>Introduction to Electronics through puzzle circuits.</li>
          </ul>
        </div>
      </div>

      {/* ===== PROGRAM 2 ===== */}
      <div className="flex gap-4">
        <div className="flex-shrink-0">
          <div className="w-10 h-10 rounded-full bg-red-600 text-white flex items-center justify-center font-bold">
            2
          </div>
        </div>
        <div>
          <h3 className="text-red-600 font-semibold">
            Preparatory & Programmes
          </h3>
          <p className="font-semibold mb-2">Classes I – V</p>
          <ul className="list-disc pl-5 text-gray-700 space-y-1">
            <li>Literacy – Various prose, poetry, drama and non-fiction.</li>
            <li>Mathematics – Focus on problem solving, logical reasoning and analytical skills.</li>
            <li>Environmental – Exploring environment & progression to higher concepts.</li>
            <li>Information & Communication Technology advancing electronics through puzzle circuits.</li>
            <li>Physical Education – Excellent indoor and outdoor games.</li>
            <li>Language skills – Honing creative writing and reading comprehension.</li>
          </ul>
        </div>
      </div>
    </div>

    {/* ===== RIGHT IMAGES ===== */}
    <div className="flex flex-col gap-6">
      <img
        src="/Images/programs3.jpg"
        alt="Academic Classroom"
      className="w-full h-[280px] object-contain bg-gray-100 rounded-lg shadow-lg"

      />
      <img
        src="/Images/programs4.jpg"
        alt="Practical Learning"
        className="w-full h-[280px] object-contain bg-gray-100 rounded-lg shadow-lg"

      />
    </div>  

  </div> 
     {/* ===== PROGRAM 3 ===== */}
<div className="flex gap-4 mb-10">
  <div className="flex-shrink-0">
    <div className="w-10 h-10 rounded-full bg-red-600 text-white flex items-center justify-center font-bold">
      3
    </div>
  </div>
  <div>
    <h3 className="text-red-600 font-semibold">
      Middle School Programmes
    </h3>
    <p className="font-semibold mb-2">Classes VI – VIII</p>
    <ul className="list-disc pl-5 text-gray-700 space-y-1">
      <li>Mastery of advanced knowledge concepts and skills.</li>
      <li>International standards for teaching assessments and lesson plans.</li>
      <li>Blend of CBSE syllabus with an international approach of the Cambridge exams.</li>
      <li>Upgraded Robotics curriculum.</li>
      <li>
        Preparing the students for competitive exams – JEE, NEET, etc. by
        in-house trained IIT graduates.
      </li>
    </ul>
  </div>
</div>

{/* ===== PROGRAM 4 ===== */}
<div className="flex gap-4 mb-10">
  <div className="flex-shrink-0">
    <div className="w-10 h-10 rounded-full bg-red-600 text-white flex items-center justify-center font-bold">
      4
    </div>
  </div>
  <div>
    <h3 className="text-red-600 font-semibold">
      Secondary School Programmes
    </h3>
    <p className="font-semibold mb-2">Classes IX – X</p>
    <ul className="list-disc pl-5 text-gray-700 space-y-1">
      <li>Mastery of advanced knowledge concepts and skills.</li>
      <li>International standards for teaching assessments and lesson plans.</li>
      <li>Blend of CBSE syllabus with an international approach of the Cambridge exams.</li>
      <li>Upgraded Robotics curriculum.</li>
      <li>
        Preparing the students for competitive exams – JEE, NEET, etc. by
        in-house trained IIT graduates.
      </li>
    </ul>
  </div>
</div>

{/* ===== PROGRAM 5 ===== */}
<div className="flex gap-4">
  <div className="flex-shrink-0">
    <div className="w-10 h-10 rounded-full bg-red-600 text-white flex items-center justify-center font-bold">
      5
    </div>
  </div>
  <div>
    <h3 className="text-red-600 font-semibold">
      Higher Secondary School Programmes
    </h3>
    <p className="font-semibold mb-2">Classes XI – XII</p>
    <ul className="list-disc pl-5 text-gray-700 space-y-1">
      <li>Mastery of advanced knowledge concepts and skills.</li>
      <li>
        <strong>Group 1:</strong> English, Physics, Chemistry, Mathematics, Biology.
      </li>
      <li>
        <strong>Group 2:</strong> English, Physics, Chemistry, Mathematics, Computer Science.
      </li>
      <li>
        <strong>Group 3:</strong> English, Accountancy, Business Studies, Economics, Computer Science.
      </li>
      <li>
        <strong>Group 4:</strong> English, Physics, Chemistry, Biology, Yoga.
      </li>
      <li>Upgraded Robotics curriculum.</li>
      <li>
        Preparing the students for competitive exams – JEE, NEET, etc. by
        in-house trained IIT graduates.
      </li>
    </ul>
  </div>
</div>
</div>
  

  {/* ================= CLASSROOM GALLERY ================= */}
<div className="max-w-7xl mx-auto px-6 md:px-16 py-14">
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

    {/* CARD 1 */}
    <div className="shadow-lg overflow-hidden">
      <img
        src="/Images/programs3.jpg"
        alt="KG Classroom"
        className="w-full h-[200px] object-cover"
      />
      <div className="bg-blue-800 text-white text-center py-3 font-semibold">
        K.G. CLASSROOM
      </div>
    </div>

    {/* CARD 2 */}
    <div className="shadow-lg overflow-hidden">
      <img
        src="/Images/programs4.jpg"
        alt="Grade I Classroom"
        className="w-full h-[200px] object-cover"
      />
      <div className="bg-blue-800 text-white text-center py-3 font-semibold">
        GRADE I CLASSROOM
      </div>
    </div>

    {/* CARD 3 */}
    <div className="shadow-lg overflow-hidden">
      <img
        src="/Images/programs5.jpg"
        alt="Grade II Classroom"
        className="w-full h-[200px] object-cover"
      />
      <div className="bg-blue-800 text-white text-center py-3 font-semibold">
        GRADE II CLASSROOM
      </div>
    </div>

    {/* CARD 4 */}
    <div className="shadow-lg overflow-hidden">
      <img
        src="/Images/programs6.jpg"
        alt="Grade VI Classroom"
        className="w-full h-[200px] object-cover"
      />
      <div className="bg-blue-800 text-white text-center py-3 font-semibold">
        GRADE VI CLASSROOM
      </div>
    </div>

  </div>
</div>


   </>
  );
}

export default Programmers;
