import React from "react";
import overviewImg from "../../assets/images/m-contact_us.jpg";
import { Link } from "react-router-dom";

const Contact = () => {
  return (
    <>
    {/* ================= TOP BANNER ================= */}
      <div className="relative w-full h-[260px] md:h-[380px] lg:h-[450px] overflow-hidden">
        <img
          src={overviewImg}
          alt="Video Gallery"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/30"></div>

        <div className="absolute inset-0 flex items-center px-6 md:px-16">
          <div className="flex items-center gap-4">
            <span className="w-1 h-12 bg-red-600"></span>
            <h1 className="text-white text-3xl md:text-4xl lg:text-5xl font-bold">
              Contact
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
          <span className="text-red-600 font-semibold">CONTACT</span>
        </div>
      </div>
    <div className="w-full">

      {/* ================= CAMPUS ADDRESS ================= */}
      <div className="max-w-7xl mx-auto px-6 md:px-16 py-14">
        <h2 className="text-3xl font-bold text-red-600 mb-6">
          Campus Address
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 shadow-lg rounded-lg overflow-hidden">

          {/* GOOGLE MAP */}
          <iframe
            title="MVM Location"
           src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3905.6060788539157!2d79.74907147482098!3d11.79276208842462!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5499da9a9ece0b%3A0x1487f884d2125000!2sMELPARIKALPET!5e0!3m2!1sen!2sin!4v1765959524291!5m2!1sen!2sin"
            className="w-full h-[350px] border-0"
            loading="lazy"
          ></iframe> 

          {/* ADDRESS PANEL */}
          <div className="bg-[#0b4ea2] text-white p-8 space-y-6">
            <div>
              <h4 className="font-bold mb-1">ADDRESS</h4>
              <p className="text-sm leading-relaxed">
                Maharishi Vidya Mandir School (MVM),<br />
                Mullodai, Kanniyakoll,<br />
                Puducherry – 607402
              </p>
            </div>

            <div>
              <h4 className="font-bold mb-1">LANDLINE</h4>
              <p className="text-sm">0413 – 2615043</p>
            </div>

            <div>
              <h4 className="font-bold mb-1">CALL & WHATSAPP</h4>
              <p className="text-sm">+91 8903370863</p>
              <p className="text-sm">+91 8903370871</p>
            </div>
          </div>
        </div>
      </div>

      {/* ================= RED INFO STRIP ================= */}
      <div className="bg-red-600 text-white py-10">
        <div className="max-w-7xl mx-auto px-6 md:px-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">

          <div>
            <p className="font-semibold">ADMISSION RELATED ENQUIRIES</p>
            <p className="text-sm">mvmpndy@gmail.com</p>
          </div>

          <div>
            <p className="font-semibold">GENERAL ENQUIRIES</p>
            <p className="text-sm">principalmvmpndy@gmail.com</p>
          </div>

          <div>
            <p className="font-semibold">FOR CAREER RELATED QUERIES</p>
            <p className="text-sm">jobsmvmpndy@gmail.com</p>
            <p className="text-sm">0413-2615043 | 8903370863</p>
          </div>

        </div>
      </div>

      {/* ================= GET IN TOUCH FORM ================= */}
      <div className="max-w-7xl mx-auto px-6 md:px-16 py-16">
        <h2 className="text-3xl font-bold text-red-600 mb-8">
          Get In Touch
        </h2>

        <form className="grid grid-cols-1 md:grid-cols-2 gap-6">

          <div>
            <label className="text-sm font-medium">Name *</label>
            <input
              type="text"
              placeholder="Enter Name"
              className="w-full border rounded-md p-3 mt-1"
            />
          </div>

          <div>
            <label className="text-sm font-medium">Email *</label>
            <input
              type="email"
              placeholder="Enter Email Address"
              className="w-full border rounded-md p-3 mt-1"
            />
          </div>

          <div>
            <label className="text-sm font-medium">Mobile *</label>
            <input
              type="text"
              placeholder="Enter Mobile Number"
              className="w-full border rounded-md p-3 mt-1"
            />
          </div>

          <div>
            <label className="text-sm font-medium">Place *</label>
            <input
              type="text"
              placeholder="Enter Place"
              className="w-full border rounded-md p-3 mt-1"
            />
          </div>

          <div className="md:col-span-2">
            <label className="text-sm font-medium">Message</label>
            <textarea
              rows="4"
              placeholder="Comment"
              className="w-full border rounded-md p-3 mt-1"
            ></textarea>
          </div>

          <div className="md:col-span-2 flex items-center gap-2">
            <input type="checkbox" />
            <span className="text-sm">
              I allow Maharishi Vidya Mandir team to contact me
            </span>
          </div>

          <div className="md:col-span-2">
            <button
              type="submit"
              className="bg-red-600 hover:bg-red-700 text-white px-10 py-3 rounded-md"
            >
              Submit
            </button>
          </div>

        </form>
      </div>
    </div> 
      </>
  );
};

export default Contact;
