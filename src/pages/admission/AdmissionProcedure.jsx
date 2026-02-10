import React from 'react';
import overviewImg from "../../assets/images/m-admssoinbanner.jpg";
import { Link } from "react-router-dom";

const AdmissionProcedure = () => {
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
            Admission Procedure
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
          <span className="text-red-600 font-semibold">ADMISSION PROCEDURE</span>
        </div>
      </div>
     
     {/* text  */}
      <div className="max-w-7xl mx-auto px-6 md:px-16 py-14">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">

        {/* ================= LEFT CONTENT ================= */}
        <div>
          <h2 className="text-3xl font-bold text-red-600 mb-4">
            Admission Procedure
          </h2>

          <p className="text-gray-700 mb-6">
            For School Admissions 2023-24, visit our application portal to{" "}
            <a
              href="https://your-admission-link-here.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-red-600 font-semibold underline hover:text-red-700"
            >
              Apply Online
            </a>.
          </p>

          <ul className="space-y-3 text-gray-700 list-disc pl-5">
            <li>
              Submit the completed registration form along with the required
              documents and fee in the school reception on or before the
              scheduled date.
            </li>
            <li>
              Let the child attend the personal interaction session.
            </li>
            <li>
              Consult the school office for the result and other admission
              formalities.
            </li>
            <li>
              Complete the formalities along with the transport application
              form, if the child uses bus facility.
            </li>
            <li>
              Please send the child to school on the date agreed upon.
            </li>
            <li>
              Admission counsellors can be contacted at{" "}
              <strong>8903370863 / 8903370871</strong>.
            </li>
          </ul>
        </div>

        {/* ================= RIGHT IMAGE ================= */}
        <div className="w-full overflow-hidden rounded-lg shadow-lg">
          <img
            src="/Images/notice-img1.jpg"
            alt="Admission Procedure"
            className="w-full h-[360px] object-cover"
          />
        </div>

      </div>
    </div>


    {/* ================= ADMISSION ELIGIBILITY CRITERIA ================= */}
<div className="bg-[#0b2e55] mt-16">
  <div className="max-w-7xl mx-auto px-6 md:px-16 py-16 grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">

    {/* LEFT TITLE */}
    <div className="lg:col-span-1 flex items-center">
      <h2 className="text-white text-3xl font-bold leading-tight">
        ADMISSION <br />
        <span className="text-white/90">ELIGIBILITY</span> <br />
        CRITERIA
      </h2>
    </div>

    {/* RIGHT TABLE */}
    <div className="lg:col-span-3 overflow-x-auto">
      <table className="w-full border border-white/20 text-sm">
        <thead>
          <tr className="bg-[#072445] text-white">
            <th className="border border-white/20 px-4 py-3 text-left">Class</th>
            <th className="border border-white/20 px-4 py-3 text-left">Age</th>
            <th className="border border-white/20 px-4 py-3 text-left">Procedure</th>
            <th className="border border-white/20 px-4 py-3 text-left">
              Required Documents
            </th>
          </tr>
        </thead>

        <tbody className="bg-white text-gray-800">
          {[
            {
              class: "Pre KG",
              age: "3 Years",
              procedure: ["Interaction with the child", "Meeting with the parent"],
              docs: ["Birth Certificate", "1 passport size photograph", "Address Proof"],
            },
            {
              class: "LKG",
              age: "4 Years",
              procedure: ["Interaction with the child", "Meeting with the parent"],
              docs: ["Birth Certificate", "1 passport size photograph", "Address Proof"],
            },
            {
              class: "UKG",
              age: "5 Years",
              procedure: ["Interaction with the child", "Meeting with the parent"],
              docs: ["Birth Certificate", "1 passport size photograph", "Address Proof"],
            },
            {
              class: "Class 1",
              age: "6 Years",
              procedure: ["Interaction with the child", "Meeting with the parent"],
              docs: ["Birth Certificate", "1 passport size photograph", "Address Proof"],
            },
            {
              class: "Class 2",
              age: "7 Years",
              procedure: [
                "Written Test",
                "Interaction with the child",
                "Meeting with the parent",
              ],
              docs: [
                "Birth Certificate",
                "1 passport size photograph",
                "Address Proof",
                "Original TC duly countersigned",
              ],
            },
            {
              class: "Class 3",
              age: "8 Years",
              procedure: [
                "Written Test",
                "Interaction with the child",
                "Meeting with the parent",
              ],
              docs: [
                "Birth Certificate",
                "1 passport size photograph",
                "Address Proof",
                "Original TC duly countersigned",
              ],
            },
            {
              class: "Class 4",
              age: "9 Years",
              procedure: [
                "Written Test",
                "Interaction with the child",
                "Meeting with the parent",
              ],
              docs: [
                "Birth Certificate",
                "1 passport size photograph",
                "Address Proof",
                "Original TC duly countersigned",
              ],
            },
            {
              class: "Class 5",
              age: "10 Years",
              procedure: [
                "Written Test",
                "Interaction with the child",
                "Meeting with the parent",
              ],
              docs: [
                "Birth Certificate",
                "1 passport size photograph",
                "Address Proof",
                "Original TC duly countersigned",
              ],
            },
            {
              class: "Class 6",
              age: "11 Years",
              procedure: [
                "Written Test",
                "Interaction with the child",
                "Meeting with the parent",
              ],
              docs: [
                "Birth Certificate",
                "1 passport size photograph",
                "Address Proof",
                "Original TC duly countersigned",
              ],
            },
            {
              class: "Class 7",
              age: "12 Years",
              procedure: [
                "Written Test",
                "Interaction with the child",
                "Meeting with the parent",
              ],
              docs: [
                "Birth Certificate",
                "1 passport size photograph",
                "Address Proof",
                "Original TC duly countersigned",
              ],
            },
            {
              class: "Class 8",
              age: "13 Years",
              procedure: [
                "Written Test",
                "Interaction with the child",
                "Meeting with the parent",
              ],
              docs: [
                "Birth Certificate",
                "1 passport size photograph",
                "Address Proof",
                "Original TC duly countersigned",
              ],
            },
          ].map((row, i) => (
            <tr key={i} className="even:bg-gray-50">
              <td className="border px-4 py-3 font-medium">{row.class}</td>
              <td className="border px-4 py-3">{row.age}</td>
              <td className="border px-4 py-3">
                <ul className="list-disc pl-4 space-y-1">
                  {row.procedure.map((p, idx) => (
                    <li key={idx}>{p}</li>
                  ))}
                </ul>
              </td>
              <td className="border px-4 py-3">
                <ul className="list-disc pl-4 space-y-1">
                  {row.docs.map((d, idx) => (
                    <li key={idx}>{d}</li>
                  ))}
                </ul>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
</div>

    </>
  );
}

export default AdmissionProcedure;
