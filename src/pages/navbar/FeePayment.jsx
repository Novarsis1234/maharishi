import React from "react";
import qrImg from "../../assets/images/qrcode (1).jpg"; // QR image
import logoImg from "../../assets/images/qrcode.jpg"; // School logo
import overviewImg from "../../assets/images/m-feebanner.jpg";
import { Link } from "react-router-dom";


const FeePayment = () => {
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
              Fee Payment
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
           FEES PAYMENTS
          </span>
        </div>
      </div> 
   
   
    <div className="max-w-7xl mx-auto px-6 md:px-16 py-16">

      {/* ================= GRID ================= */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">

        {/* ================= LEFT CONTENT ================= */}
        <div>
          <h2 className="text-3xl font-bold text-red-600 mb-4">
            Fee Payment Procedure
          </h2>

          <p className="text-gray-700 mb-4">
            Scan the Q.R. Code and pay the school fee.
          </p>

          <a
            href="https://www.icicibank.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-red-600 font-semibold hover:underline"
          >
            Click Here... ICICI Easy Pay Link and Pay Your Ward Fees.
          </a>
        </div>

        {/* ================= RIGHT QR CARD ================= */}
        <div className="flex justify-center">
          <div className="bg-red-700 rounded-xl p-6 w-full max-w-sm">

            <div className="bg-white rounded-xl overflow-hidden">

              {/* LOGO SECTION */}
              <div className="flex flex-col items-center py-4 border-b">
                <img
                  src={logoImg}
                  alt="MVM Logo"
                  className="w-20 mb-2"
                />
                <p className="text-xs text-gray-600">
                  CBSE Aff. No: 2930084
                </p>
              </div>

              {/* TITLE */}
              <div className="bg-red-700 text-white text-center py-3 font-bold">
                MAHARISHI VIDYA MANDIR TRUST
              </div>

              {/* QR IMAGE */}
              <div className="p-6 flex flex-col items-center">
                <img
                  src={qrImg}
                  alt="QR Code"
                  className="w-48 h-48 object-contain mb-4 border"
                />

                <p className="bg-gray-300 text-gray-800 text-sm px-3 py-1 mb-2">
                  Pay using any digital payment method
                </p>

                <p className="font-semibold text-gray-800">
                  UPI : <span className="font-bold">mvmmpondy@icici</span>
                </p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
     </>
  );
};

export default FeePayment;
