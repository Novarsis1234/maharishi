import React from 'react';
import overviewImg from "../../assets/images/m-webbanner.jpg";
import { Link } from "react-router-dom"; 

const complianceData = [
  {
    sr: "01",
    info: "Details of Curriculum",
    link: "/Images/webpage1.pdf",
  },
  {
    sr: "02",
    info: "Transfer Certificate Sample",
    link: "/Images/webpage2.pdf",
  },
  {
    sr: "03",
    info: "Norms followed for fixing fee",
    link: "/Images/webpage3.pdf",
  },
  {
    sr: "04",
    info: "Affiliation status (Middle / Secondary / Senior Secondary)",
    text: "Granted Affiliation upto Secondary Level",
  },
  {
    sr: "05",
    info: "Details of Teachers including qualifications",
    link: "/Images/webpage4.pdf",
  },
  {
    sr: "06",
    info: "The number of students class wise",
    link: "/Images/webpage5.pdf",
  },
  {
    sr: "07",
    info: "Postal address and contact details",
    link: "/Images/webpage6.pdf",
  },
  {
    sr: "08",
    info: "List of books prescribed in various classes",
    link: "/Images/webpage7.pdf",
  },
  {
    sr: "09",
    info: "Annual Report",
    link: "/Images/webpage8.pdf",
  },
  {
    sr: "10",
    info: "School Circulars",
    link: "/Images/webpage9.pdf",
  },
  {
    sr: "11",
    info:
      "Written declaration by Manager & Principal regarding prescribed books",
    text: "Yes",
  },
  {
    sr: "12",
    info: "Information regarding fee structure",
    text: "Yes",
  },
  {
    sr: "13",
    info: "Period of Affiliation",
    text: "01-04-2022 to 31-03-2027",
  },
  {
    sr: "14",
    info: "Details of Teacher Training",
    link: "/Images/webpage10.pdf",
  },
  {
    sr: "15",
    info:
      "Academic achievements, sports, innovations, PTA activities & SMC decisions",
    link: "/Images/webpage11.pdf",
  },
];

const Webcom = () => {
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
            WEB COMPLIANCE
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
          <span className="text-red-600 font-semibold">WEB COMPLIANCE</span>
        </div>
      </div>  


      <div className="max-w-7xl mx-auto px-6 md:px-16 py-14">
      <h2 className="text-3xl font-bold text-red-600 mb-6">
        A. School Website Compliance Information
      </h2>

      <div className="overflow-x-auto border border-gray-300 rounded-lg">
        <table className="w-full border-collapse text-sm md:text-base">
          <thead className="bg-blue-800 text-white">
            <tr>
              <th className="border p-3 w-20 text-center">SR. NO.</th>
              <th className="border p-3 text-left">INFORMATION</th>
              <th className="border p-3 text-left">DETAILS</th>
            </tr>
          </thead>

          <tbody>
            {complianceData.map((item, index) => (
              <tr
                key={index}
                className="odd:bg-white even:bg-gray-50 hover:bg-gray-100"
              >
                <td className="border p-3 text-center font-medium">
                  {item.sr}
                </td>

                <td className="border p-3">{item.info}</td>

                <td className="border p-3">
                  {item.link ? (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:text-red-600 underline font-medium"
                    >
                      View PDF
                    </a>
                  ) : (
                    <span className="font-medium">{item.text}</span>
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

export default Webcom;
