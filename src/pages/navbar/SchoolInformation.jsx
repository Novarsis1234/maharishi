import React from 'react';
import overviewImg from "../../assets/images/school_infobanner.jpg";
import { Link } from "react-router-dom"; 

const generalInfo = [
  { sr: "01", info: "Name of the School", details: "Maharishi Vidya Mandir" },
  { sr: "02", info: "Affiliation No. if Applicable", details: "2930084" },
  { sr: "03", info: "School code if Applicable", details: "56403" },
  {
    sr: "04",
    info: "Complete address with pin code",
    details: "Keel Parikalpet, Mullodai, Puducherry - 607 402.",
  },
  {
    sr: "05",
    info: "Principal name & qualification",
    details: "E. Jayaganapathy - M.Sc., M.Sc., M.Ed.",
  },
  { sr: "06", info: "School email id", details: "mvmpndy@gmail.com" },
  {
    sr: "07",
    info: "Contact Details (Landline/Mobile)",
    details: "0413-2615043 | Mob: 8903370863",
  },
];


const documentsData = [
  {
    sr: "01",
    info:
      "Copies of affiliation/upgradation letter and recent extension of affiliation, if any",
    link: "/Images/schoolinformation1.pdf",
  },
  {
    sr: "02",
    info:
      "Copies of societies/trust/company registration/renewal certificate, as applicable",
    link: "/Images/schoolinformation2.pdf",
  },
  {
    sr: "03",
    info:
      "Copy Of No Objection Certificate (NOC) issued, If Applicable, By The State Govt./UT",
    link: "/Images/schoolinformation3.pdf",
  },
  {
    sr: "04",
    info:
      "Copies of recognition certificate under RTE Act, 2009, and its renewal if applicable",
    link: "/Images/schoolinformation4.pdf",
  },
  {
    sr: "05",
    info: "Copies of land certificate",
    link: "/Images/schoolinformation5.pdf",
  },
  {
    sr: "06",
    info:
      "Copy of valid building safety certificate as per the national building code",
    link: "/Images/schoolinformation6.pdf",
  },
  {
    sr: "07",
    info:
      "Copy of valid fire safety certificate issued by the competent authority",
    link: "/Images/schoolinformation7.pdf",
  },
  {
    sr: "08",
    info:
      "Copy of the DEO certificate submitted by the school for affiliation/upgradation/extension of affiliation or self-certification by school",
    link: "/Images/schoolinformation8.pdf",
  },
  {
    sr: "09",
    info: "Copies of valid water, health and sanitation certificates",
    link: "/Images/schoolinformation9.pdf",
  },
  {
    sr: "10",
    info: "Copies of Audit Report Past 3 Years",
    link: "/Images/schoolinformation10.pdf",
  },
  {
    sr: "11",
    info: "Mandatory Public Disclosure",
    link: "/Images/schoolinformation11.pdf",
  },
  {
    sr: "12",
    info: "List of Rectified Deficiencies",
    link: "public/Images/schoolinformation12.pdf",
  },
]; 

const resultsData = [
  {
    sr: "01",
    info: "Fee Structure of the School",
    link: "/Images/information1.pdf",
  },
  {
    sr: "02",
    info: "Annual Academic Calendar",
    link: "/Images/information2.pdf",
  },
  {
    sr: "03",
    info: "List of School Management Committee (SMC)",
    link: "/Images/information3.pdf",
  },
  {
    sr: "04",
    info: "List of parent teacher association (PTA) members",
    link: "/Images/information4.pdf",
  },
  {
    sr: "05",
    info:
      "Last three-year result of the board examination as per applicability",
    link: "/Images/information5.pdf",
  },
];

/* ===================== D. STAFF (TEACHING) ===================== */
const staffData = [
  { sr: "01", info: "Principal", details: "01" },
  { sr: "02", info: "Total No. of Teachers", details: "37" },
  { sr: "03", info: "No. of PGT", details: "04" },
  { sr: "04", info: "No. of TGT", details: "08" },
  { sr: "05", info: "No. of PRT", details: "19" },
  { sr: "06", info: "Teacher Section Ratio", details: "1.5:1" },
  {
    sr: "07",
    info: "Details of Special Educator",
    details: "Mrs. Gowiska - M.Sc., B.Ed., Special Educator",
  },
  {
    sr: "08",
    info: "Details of counsellor and wellness teacher",
    details: "Ms. Aruna - B.A., B.Ed., Dip - Prosthetics & Orthotics",
  },
];
 
const infrastructureData = [
  {
    sr: "01",
    info: "Total campus area of the school (in square mtr)",
    details: "24826 sq.mtr",
  },
  {
    sr: "02",
    info: "No. and size of the class rooms (in sq mtr)",
    details: "67 - 66 sq.mtr each",
  },
  {
    sr: "03",
    info:
      "No. and size of laboratories including computer labs (in sq mtr)",
    details: "06 - 120 sq.mtr each",
  },
  {
    sr: "04",
    info: "Internet Facility (Yes/No)",
    details: "Yes",
  },
  {
    sr: "05",
    info: "No. of girl's toilets",
    details: "30",
  },
  {
    sr: "06",
    info: "No. of boy's toilets",
    details: "32",
  },
  {
    sr: "07",
    info:
      "Link of YouTube video of the inspection of school covering the infrastructure of the school",
    details: "https://youtu.be/_L28Hc20vFU",
    isLink: true,
  },
  {
    sr: "08",
    info:
      "Link of YouTube video of the inspection of school covering the infrastructure of the school - New",
    details: "https://youtu.be/gmLKQ5Zyp4",
    isLink: true,
  },
];

const SchoolInformation = () => {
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
           SCHOOL INFORMATION
            </h1>
          </div>
        </div>
      </div>
      {/* Link  */}
      <div className="max-w-7xl mx-auto px-6 md:px-16 pt-6">
        <div className="flex justify-end text-sm font-medium">
          <Link to="/" className="text-gray-600 hover:text-red-600 transition">
            HOME
          </Link>
          <span className="mx-2 text-gray-400">/</span>
          <span className="text-red-600 font-semibold">SCHOOL INFORMATION</span>
        </div>
      </div>  
   
   {/* genral imgormation  */}
    <div className="max-w-7xl mx-auto px-6 md:px-16 py-14">

      {/* ===== HEADING ===== */}
      <h2 className="text-3xl font-bold text-red-600 mb-6">
        A. General Information
      </h2>

      {/* ===== TABLE ===== */}
      <div className="overflow-x-auto border border-gray-300">
        <table className="w-full border-collapse">

          {/* TABLE HEAD */}
          <thead>
            <tr className="bg-[#0b4ea2] text-white text-left">
              <th className="border border-gray-300 px-4 py-3 w-[120px]">
                SR. NO.
              </th>
              <th className="border border-gray-300 px-4 py-3 w-[40%]">
                INFORMATION
              </th>
              <th className="border border-gray-300 px-4 py-3">
                DETAILS
              </th>
            </tr>
          </thead>

          {/* TABLE BODY */}
          <tbody>
            {generalInfo.map((item, index) => (
              <tr
                key={index}
                className="odd:bg-white even:bg-gray-50"
              >
                <td className="border border-gray-300 px-4 py-3 text-center font-medium">
                  {item.sr}
                </td>
                <td className="border border-gray-300 px-4 py-3">
                  {item.info}
                </td>
                <td className="border border-gray-300 px-4 py-3">
                  {item.details}
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>
    </div>
  
  {/* b  */}
   <div className="max-w-7xl mx-auto px-6 md:px-16 py-14">

      {/* ===== HEADING ===== */}
      <h2 className="text-3xl font-bold text-red-600 mb-6">
        B. Documents Information
      </h2>

      {/* ===== TABLE ===== */}
      <div className="overflow-x-auto border border-gray-300">
        <table className="w-full border-collapse">

          {/* TABLE HEADER */}
          <thead>
            <tr className="bg-[#0b4ea2] text-white">
              <th className="border border-gray-300 px-4 py-3 w-[90px] text-center">
                SR. NO.
              </th>
              <th className="border border-gray-300 px-4 py-3 text-left">
                DOCUMENTS INFORMATION
              </th>
              <th className="border border-gray-300 px-4 py-3 text-left w-[35%]">
                UPLOAD DETAILS
              </th>
            </tr>
          </thead>

          {/* TABLE BODY */}
          <tbody>
            {documentsData.map((item, index) => (
              <tr key={index} className="odd:bg-white even:bg-gray-50">
                <td className="border border-gray-300 px-4 py-3 text-center font-medium">
                  {item.sr}
                </td>

                <td className="border border-gray-300 px-4 py-3">
                  {item.info}
                </td>

                <td className="border border-gray-300 px-4 py-3">
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-red-600 underline break-all"
                  >
                    {item.link}
                  </a>
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>
    </div> 

    {/* c */} 
    <div className="max-w-7xl mx-auto px-6 md:px-16 py-14">

      {/* ===================== C. RESULTS & ACADEMICS ===================== */}
      <h2 className="text-3xl font-bold text-red-600 mb-6">
        C. Results & Academics
      </h2>

      <div className="overflow-x-auto border border-gray-300 mb-14">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-[#0b4ea2] text-white">
              <th className="border border-gray-300 px-4 py-3 w-[90px] text-center">
                SR. NO.
              </th>
              <th className="border border-gray-300 px-4 py-3 text-left">
                DOCUMENTS INFORMATION
              </th>
              <th className="border border-gray-300 px-4 py-3 text-left w-[35%]">
                UPLOAD DETAILS
              </th>
            </tr>
          </thead>

          <tbody>
            {resultsData.map((item, index) => (
              <tr key={index} className="odd:bg-white even:bg-gray-50">
                <td className="border border-gray-300 px-4 py-3 text-center">
                  {item.sr}
                </td>
                <td className="border border-gray-300 px-4 py-3">
                  {item.info}
                </td>
                <td className="border border-gray-300 px-4 py-3">
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-red-600 underline break-all"
                  >
                    {item.link}
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ===================== D. STAFF (TEACHING) ===================== */}
      <h2 className="text-3xl font-bold text-red-600 mb-6">
        D. Staff (Teaching)
      </h2>

      <div className="overflow-x-auto border border-gray-300">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-[#0b4ea2] text-white">
              <th className="border border-gray-300 px-4 py-3 w-[90px] text-center">
                SR. NO.
              </th>
              <th className="border border-gray-300 px-4 py-3 text-left">
                INFORMATION
              </th>
              <th className="border border-gray-300 px-4 py-3 text-left w-[35%]">
                DETAILS
              </th>
            </tr>
          </thead>

          <tbody>
            {staffData.map((item, index) => (
              <tr key={index} className="odd:bg-white even:bg-gray-50">
                <td className="border border-gray-300 px-4 py-3 text-center">
                  {item.sr}
                </td>
                <td className="border border-gray-300 px-4 py-3">
                  {item.info}
                </td>
                <td className="border border-gray-300 px-4 py-3">
                  {item.details}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>  

    {/* E  */}
     <div className="max-w-7xl mx-auto px-6 md:px-16 py-14">

      {/* ===================== HEADING ===================== */}
      <h2 className="text-3xl font-bold text-red-600 mb-6">
        E. School Infrastructure
      </h2>

      {/* ===================== TABLE ===================== */}
      <div className="overflow-x-auto border border-gray-300">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-[#0b4ea2] text-white">
              <th className="border border-gray-300 px-4 py-3 w-[90px] text-center">
                SR. NO.
              </th>
              <th className="border border-gray-300 px-4 py-3 text-left">
                INFORMATION
              </th>
              <th className="border border-gray-300 px-4 py-3 text-left w-[35%]">
                DETAILS
              </th>
            </tr>
          </thead>

          <tbody>
            {infrastructureData.map((item, index) => (
              <tr key={index} className="odd:bg-white even:bg-gray-50">
                <td className="border border-gray-300 px-4 py-3 text-center">
                  {item.sr}
                </td>
                <td className="border border-gray-300 px-4 py-3">
                  {item.info}
                </td>
                <td className="border border-gray-300 px-4 py-3">
                  {item.isLink ? (
                    <a
                      href={item.details}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:text-red-600 underline break-all"
                    >
                      {item.details}
                    </a>
                  ) : (
                    item.details
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>

    </>
  );
}

export default SchoolInformation;
