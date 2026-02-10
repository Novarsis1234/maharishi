import React from 'react';
import overviewImg from "../../assets/images/m-rulesbanner.jpg";
import { Link } from "react-router-dom";

const Rules = () => {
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
            Rules & Regulations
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
          <span className="text-red-600 font-semibold">RULES & REGULATIONS</span>
        </div>
      </div>

      {/* ================= SCHOOL BELL TIMINGS ================= */}
<div className="max-w-7xl mx-auto px-6 md:px-16 py-14">
  <h2 className="text-center text-3xl font-bold text-red-600 mb-8">
    SCHOOL BELL TIMINGS
  </h2>

  <div className="overflow-x-auto">
    <table className="w-full border border-gray-300 text-sm md:text-base">
      <thead>
        <tr className="bg-blue-700 text-white">
          <th className="border border-gray-300 px-4 py-3 text-left">
            SR. NO.
          </th>
          <th className="border border-gray-300 px-4 py-3 text-left">
            TIME
          </th>
          <th className="border border-gray-300 px-4 py-3 text-left">
            DURATION
          </th>
          <th className="border border-gray-300 px-4 py-3 text-left">
            PERIOD
          </th>
        </tr>
      </thead>

      <tbody className="bg-white text-gray-800">
        {[
          ["1", "08.20 a.m. – 08.30 a.m.", "10 Minutes", "Reporting & Assembling"],
          ["2", "08.30 a.m. – 09.00 a.m.", "30 Minutes", "Assembly & Morning Meditation"],
          ["3", "09.00 a.m. – 09.10 a.m.", "10 Minutes", "Morning Breakfast"],
          ["4", "09.10 a.m. – 09.50 a.m.", "40 Minutes", "1st Period"],
          ["5", "09.50 a.m. – 10.30 a.m.", "40 Minutes", "2nd Period"],
          ["7", "10.30 a.m. – 10.40 a.m.", "10 Minutes", "Short Break"],
          ["8", "10.40 a.m. – 11.20 a.m.", "40 Minutes", "3rd Period"],
          ["9", "11.20 a.m. – 12.00 Noon", "40 Minutes", "4th Period"],
          ["10", "12.00 Noon – 12.30 p.m.", "30 Minutes", "Lunch"],
          ["11", "12.30 p.m. – 01.10 p.m.", "40 Minutes", "5th Period"],
          ["12", "01.10 p.m. – 01.50 p.m.", "40 Minutes", "6th Period"],
          ["13", "01.50 p.m. – 02.20 p.m.", "10 Minutes", "Short Break"],
          ["14", "02.00 p.m. – 02.50 p.m.", "50 Minutes", "7th Period ECA & CCA"],
          ["15", "02.50 p.m. – 03.30 p.m.", "40 Minutes", "8th Period"],
          ["16", "03.30 p.m. – 03.40 p.m.", "10 Minutes", "Evening Prayer"],
        ].map((row, index) => (
          <tr key={index} className="even:bg-gray-50">
            <td className="border border-gray-300 px-4 py-3">{row[0]}</td>
            <td className="border border-gray-300 px-4 py-3">{row[1]}</td>
            <td className="border border-gray-300 px-4 py-3">{row[2]}</td>
            <td className="border border-gray-300 px-4 py-3">{row[3]}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
</div>

  
  {/* ================= SCHOOL UNIFORM ================= */}
  <div className="max-w-7xl mx-auto px-6 md:px-16 py-14">
  <h2 className="text-3xl font-bold text-red-600 mb-1">
    SCHOOL UNIFORM
  </h2>

  <a
    href="/uniform-pictures"
    target="_blank"
    rel="noopener noreferrer"
    className="text-blue-600 font-medium underline hover:text-blue-800"
  >
    click here to view Uniform Pictures
  </a>

  {/* ===== UNIFORM TABLE ===== */}
  <div className="overflow-x-auto mt-6">
    <table className="w-full border border-gray-300 text-sm md:text-base">
      <thead>
        <tr className="bg-gray-100">
          <th className="border px-4 py-3 text-left">Class</th>
          <th className="border px-4 py-3 text-left">Boys</th>
          <th className="border px-4 py-3 text-left">Girls</th>
          <th className="border px-4 py-3 text-left">Day</th>
        </tr>
      </thead>
      <tbody className="bg-white">
        <tr>
          <td className="border px-4 py-2">L.K.G - U.K.G</td>
          <td className="border px-4 py-2">
            Brown colour trousers + Brown checked shirt
          </td>
          <td className="border px-4 py-2">
            Brown colour Pinafore + Brown checked shirt
          </td>
          <td className="border px-4 py-2">Monday to Friday</td>
        </tr>

        <tr className="bg-gray-50">
          <td className="border px-4 py-2">Class I - Class V</td>
          <td className="border px-4 py-2">
            White colour trousers + White shirt
          </td>
          <td className="border px-4 py-2">
            White colour Skirt + White shirt
          </td>
          <td className="border px-4 py-2">Monday</td>
        </tr>

        <tr>
          <td className="border px-4 py-2">Class I - Class V</td>
          <td className="border px-4 py-2">
            Brown colour trousers + Brown checked shirt
          </td>
          <td className="border px-4 py-2">
            Brown colour Pinafore + Brown checked shirt
          </td>
          <td className="border px-4 py-2">Tuesday to Saturday</td>
        </tr>

        <tr className="bg-gray-50">
          <td className="border px-4 py-2">Class VI - Class VII</td>
          <td className="border px-4 py-2">
            White colour Pant + White shirt
          </td>
          <td className="border px-4 py-2">
            White colour Skirt + White shirt
          </td>
          <td className="border px-4 py-2">Monday</td>
        </tr>

        <tr>
          <td className="border px-4 py-2">Class VI - Class VII</td>
          <td className="border px-4 py-2">
            Brown colour Pant + Brown checked shirt
          </td>
          <td className="border px-4 py-2">
            Brown colour Pinafore + Brown checked shirt
          </td>
          <td className="border px-4 py-2">Tuesday to Saturday</td>
        </tr>

        <tr className="bg-gray-50">
          <td className="border px-4 py-2">Class VIII</td>
          <td className="border px-4 py-2">
            White colour Pant + White shirt
          </td>
          <td className="border px-4 py-2">
            White colour Churidar
          </td>
          <td className="border px-4 py-2">Monday</td>
        </tr>

        <tr>
          <td className="border px-4 py-2">Class VIII</td>
          <td className="border px-4 py-2">
            Brown colour Pant + Brown checked shirt
          </td>
          <td className="border px-4 py-2">
            Brown colour Churidar Bottom + Brown checked Top
          </td>
          <td className="border px-4 py-2">Tuesday to Saturday</td>
        </tr>
      </tbody>
    </table>
  </div>

  {/* ===== NOTES ===== */}
  <ul className="mt-6 list-disc pl-5 text-gray-700 space-y-2">
    <li>
      On a daily basis, all students should wear white socks and black shoes
      (Monday to Saturday).
    </li>
    <li>
      Girls must plait their hair on both sides using a white ribbon.
    </li>
  </ul>

  {/* ================= SCHOOL FEE ================= */}
  <div className="mt-14">
    <h2 className="text-3xl font-bold text-red-600 mb-1">
      SCHOOL FEE
    </h2>

    <a
      href="/pay-online-fee"
      target="_blank"
      rel="noopener noreferrer"
      className="text-blue-600 font-medium underline hover:text-blue-800"
    >
      click here to Pay Online Fee
    </a>

    <p className="text-gray-700 mt-4 leading-relaxed">
      Fees are collected in three installments in April, August and December.
      The fees will be remitted on or before the 10th of the month. Fees can also
      be remitted annually for the whole year in April. Transport charges are
      collected in three installments a year in April, August and December.
    </p>
  </div>
  </div>

 {/* ================= EXAMINATION SYSTEM ================= */}
<div className="max-w-7xl mx-auto px-6 md:px-16 py-14">
  <h2 className="text-3xl font-bold text-red-600 mb-4">
    EXAMINATION SYSTEM
  </h2>

  <p className="text-gray-700 leading-relaxed">
    Examinations are a formal assessment process, where students can showcase
    their knowledge and proficiency in a given subject or topic. It is an
    effective way to analyze the students’ understanding and grasping power.
    Examinations are a measurement of how much the students learn and constrain
    in their study. To evaluate the student's ability of learning, the MVM
    school conducts 6 Periodic Assessments for Grades Pre.KG to Grade V and
    4 Periodic Assessments as well as half-yearly and annual assessment for
    Grades VI to VIII.
  </p>

  {/* ================= RULES OF THE SCHOOL ================= */}
  <h2 className="text-3xl font-bold text-red-600 mt-12 mb-4">
    RULES OF THE SCHOOL
  </h2>

  <ul className="list-disc pl-6 space-y-3 text-gray-700 leading-relaxed">
    <li>
      On working days and at the school functions children are expected to wear
      the uniform prescribed for the session. They must come to school neatly
      dressed or else they will be sent back and will be liable to disciplinary
      action.
    </li>
    <li>
      Children are strictly forbidden from going out of the school during
      school hours without permission from the Principal.
    </li>
    <li>
      Books, Notebooks, Bags, Tiffin box, etc. should bear their name and class
      of the owner. The school is not responsible for any such thing that gets
      lost.
    </li>
    <li>
      Those who bring bicycles should keep them properly locked at the place
      fixed for them. Cycling in the school premises is not allowed.
    </li>
    <li>
      Once a student attends the school, he / she will not be allowed any sort
      of leave. In case of emergency the child will be escorted home by the
      parent with the written permission of the principal.
    </li>
    <li>
      Class monitors shall maintain the class discipline in the absence of the
      teacher. All students should co-operate with the monitor in maintaining
      discipline in the class.
    </li>
    <li>
      No student shall go out of the class without out-pass.
    </li>
    <li>
      No student shall loiter in the school and disturb the teaching of the
      other classes. Free time is to be properly utilized in the reading room
      and library.
    </li>
    <li>
      All the pupils should come in the prescribed neat uniform everyday during
      the school hours and to all school function.
    </li>
    <li>
      Pupils should not come with ornaments or valuable articles to school.
      They are responsible for the safe custody of their books and belongings.
    </li>
    <li>
      During school hours parents / guardians are not allowed to see their wards
      or their teachers in the classroom without the permission of the
      Principal.
    </li>
    <li>
      Any communication, request or complaint made by the parents / guardians
      should be addressed only to the Principal and not to the class teachers.
    </li>
    <li>
      Any willful damage caused by the pupil to the building, furniture,
      apparatus or any other school property is liable to be made good by the
      parent / guardian.
    </li>
    <li>
      Pupil who is ill for a long period must produce a Medical Certificate.
    </li>
    <li>
      Homework assigned to the pupil by the teachers should be done regularly
      and parents / guardians are requested to co-operate with the school
      authorities by checking the homework of their wards.
    </li>
    <li>
      Pupil should be punctual to school and bring the prescribed books
      according to their timetable.
    </li>
    <li>
      Pupil will be eligible to sit for Examination only if they put in 80% of
      attendance.
    </li>
    <li>
      Distributing chocolates on birthday is strictly prohibited.
    </li>
  </ul>
</div>

   </>
  );
}

export default Rules;
