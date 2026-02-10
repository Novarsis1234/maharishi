import React from 'react';
import overviewImg from "../../assets/images/m-MobileApp.jpg";
import { Link } from "react-router-dom";
import appImg from "../../assets/images/mobileapp-mobile.jpg"; 

const MobileApp = () => {
  return (
    <div>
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
              Student's Mobile App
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
           STUDENT MOBILE APP
          </span>
        </div>
      </div> 
      {/* text  */}
          <div className="max-w-7xl mx-auto px-6 md:px-16 py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">

        {/* ================= LEFT CONTENT ================= */}
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-red-600 mb-6">
            Student's Mobile App
          </h2>

          <p className="text-gray-700 leading-relaxed mb-4">
            My Schoolguru is a School Parent Communication App or a school app
            for parents, that mean parents can easily communicate with teachers.
            This school app supports communication between teachers, school
            management and students very fast and efficiently without taking
            much effort, every task can be completed in a single click.
          </p>

          <p className="text-gray-700 leading-relaxed mb-4">
            School parent communication is an inevitable task, school
            management, as well as parents, shows greater interest to conduct
            the meetings. But everyone has numerous schedules to be followed
            and as a result very limited time available. In this context, our
            school management mobile app is a boon for every parent.
          </p>

          <p className="text-gray-700 leading-relaxed mb-6">
            Everyone owns a mobile phone, Schoolguru app just conserve your
            precious time as well as helps you monitor your child’s academic
            status.
          </p>

          <p className="text-red-600 font-semibold mb-3">
            Maharishi Vidya Mandir Puducherry Student Mobile Available in Google
            Play Store
          </p>

          <p className="mb-1">
            <span className="font-semibold">Mobile App School code is :</span>{" "}
            <span className="text-red-600 font-bold">MVM6002</span>
          </p>

          <p className="mb-4">
            <span className="font-semibold">User id is :</span>{" "}
            Student's Admission No.
          </p>

          {/* ===== DOWNLOAD LINK ===== */}
          <a
            href="https://play.google.com/store/apps/details?id=com.myschoolguru"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 font-semibold text-lg hover:text-blue-800 underline"
          >
            MVM App Click here to Download
          </a>
        </div>

        {/* ================= RIGHT IMAGE ================= */}
        <div className="flex justify-center md:justify-end">
          <img
            src={appImg}
            alt="Student Mobile App"
            className="w-full max-w-md rounded-lg shadow-lg object-cover"
          />
        </div>

      </div>
    </div>

    </div>
  );
}

export default MobileApp;
