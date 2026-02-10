import React from "react";
import campusImg from "../../assets/images/school.jpg";
import {
  FaFacebookF,
  FaYoutube,
  FaWhatsapp,
  FaInstagram,
} from "react-icons/fa";

// ⬆️ yahan apni image ka exact path do

const OnlineApply = () => {
  return (
    <>

     

     {/* 1st  */}
    <div className="bg-[#f3cd1c] py-10 pt-40">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">

          {/* ================= LEFT IMAGE SECTION ================= */}
          <div className="lg:col-span-2 bg-white shadow-lg overflow-hidden">
            <div className="relative">
              <img
                src={campusImg}
                alt="Maharishi Vidya Mandir"
                className="w-full h-full object-cover"
              />

              {/* Overlay Text */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center bg-black/30 px-4">
                <p className="text-white text-sm mb-2">“Jai Guru Dev”</p>
                <h1 className="text-white text-3xl md:text-4xl font-bold">
                  MAHARISHI VIDYA MANDIR
                </h1>
                <p className="text-white mt-2 text-sm md:text-base">
                  A unit of Chennai’s Maharishi Vidya Mandir Group of Schools
                </p>
                <p className="text-white font-semibold mt-1">PUDUCHERRY</p>
              </div>

              {/* Affiliation */}
              <div className="absolute top-4 right-4 bg-white px-3 py-1 text-xs font-semibold">
                CBSE Aff. No : 2930084
              </div>
            </div>
          </div>

          {/* ================= RIGHT FORM SECTION ================= */}
          <div className="bg-[#f3cd1c] p-6 flex flex-col justify-center">
            <h2 className="text-2xl font-bold mb-2">
              Admission Enquiry
            </h2>
            <p className="text-lg font-semibold mb-6">2025–26</p>

            <form className="space-y-4">

              <input
                type="text"
                placeholder="Enter Name *"
                className="w-full px-4 py-2 outline-none bg-white"
              />

              <input
                type="text"
                placeholder="Enter Father Name *"
                className="w-full px-4 py-2 outline-none bg-white"
              />

              <input
                type="text"
                placeholder="Enter Mother Name *"
                className="w-full px-4 py-2 outline-none bg-white"
              />

              <select className="w-full px-4 py-2 outline-none bg-white">
                <option>Select Class *</option>
                <option>Pre KG</option>
                <option>LKG</option>
                <option>UKG</option>
                <option>I</option>
                <option>II</option>
                <option>III</option>
                <option>IV</option>
                <option>V</option>
                <option>VI</option>
                <option>VII</option>
                <option>VIII</option>
                <option>IX</option>
                <option>X</option>
                <option>XI</option>
                <option>XII</option>
              </select>

              <input
                type="email"
                placeholder="Enter Email *"
                className="w-full px-4 py-2 outline-none bg-white"
              />

              <div className="grid grid-cols-2 gap-3 bg-white">
                <select className="px-4 py-2 outline-none">
                  <option>Select a Branch *</option>
                  <option>Puducherry</option>
                </select>

                <select className="px-4 py-2 outline-none">
                  <option>Transport *</option>
                  <option>Yes</option>
                  <option>No</option>
                </select>
              </div>

              <input
                type="tel"
                placeholder="Mobile Number *"
                className="w-full px-4 py-2 outline-none bg-white"
              />

              <button
                type="submit"
                className="bg-[#0a6b8a] text-white px-8 py-2 rounded-full mt-4 hover:bg-[#095c76] transition"
              >
                Submit
              </button>
            </form>

            <p className="mt-6 text-sm">
              Contact: 📞 <strong>8903370863</strong>
            </p>
          </div>

        </div>
      </div>
    </div>

   
    {/* ================= ABOUT MVM SECTION ================= */}
<div className="bg-white py-16">
  <div className="max-w-7xl mx-auto px-6 text-center">

    <h2 className="text-3xl font-bold text-gray-700 uppercase">
      Best Upcoming CBSE School in
    </h2>
    <h3 className="text-4xl font-extrabold text-gray-800 mt-2">
      Puducherry
    </h3>
    <p className="text-gray-600 mt-3">
      Give your child The Best Education.
    </p>

    {/* ====== Vision / Mission Cards ====== */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">

      {[
        {
          title: "Vision",
          desc:
            "Maharishi Vidya Mandir stimulates a safe learning environment with innovative and responsive teaching thereby aspiring for academic excellence...",
          btn: "More",
        },
        {
          title: "Mission",
          desc:
            "The School strives to improve the performance of the students every year in such a way that at least 40% of the students get into high profile...",
          btn: "More",
        },
        {
          title: "School Motto",
          desc:
            "Knowledge is structured in consciousness means consciousness constitutes knowledge. If we want complete ...",
          btn: "More",
        },
        {
          title: "School Emblem",
          desc:
            "The Emblem of the School is very significant, for it tells the whole story of human life. The tree here is the tree of knowledge...",
          btn: "More",
        },
      ].map((item, index) => (
        <div
          key={index}
          className="border-2 border-yellow-500 rounded-md overflow-hidden"
        >
          <div className="bg-yellow-500 text-white font-bold py-3 text-lg">
            {item.title}
          </div>
          <div className="p-6 text-gray-600 text-sm leading-relaxed">
            {item.desc}
          </div>
          <div className="pb-6">
            <button className="bg-indigo-600 text-white px-6 py-2 rounded-full text-sm hover:bg-indigo-700 transition">
              {item.btn}
            </button>
          </div>
        </div>
      ))}
    </div>

    {/* ====== FACTS SECTION ====== */}
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">

      {[
        { number: "16", label: "States" },
        { number: "46", label: "+ Branches in Tamilnadu" },
        { number: "160", label: "+ Branches in India" },
        { number: "100,000", label: "+ Students" },
        { number: "7,500", label: "+ Staffs" },
        { number: "40", label: "+ Years of Experience" },
        { number: "16", label: "+ Educational Partners" },
        { number: "15", label: "+ ECA Activities" },
      ].map((fact, i) => (
        <div
          key={i}
          className="bg-yellow-500 text-white py-8 rounded-md shadow-md"
        >
          <h4 className="text-4xl font-extrabold">{fact.number}</h4>
          <p className="mt-2 text-sm tracking-wide">{fact.label}</p>
        </div>
      ))}
    </div>
  </div>
</div> 

 {/* 3rd  */}
 {/* ================= VIDEO + INFO SECTION ================= */}
<div className="bg-white py-20">
  <div className="max-w-7xl mx-auto px-6 text-center">

    {/* ===== Heading ===== */}
    <h2 className="text-3xl md:text-4xl font-bold text-gray-700">
      Best Upcoming CBSE School in Puducherry
    </h2>
    <p className="text-gray-600 mt-3 text-lg">
      Give Your Child The Best Education
    </p>

    {/* ===== YouTube Video ===== */}
    <div className="mt-10 flex justify-center">
      <div className="w-full md:w-[800px] aspect-video shadow-xl rounded-lg overflow-hidden">
        <iframe
          className="w-full h-full"
          src="https://www.youtube.com/embed/rsTyd7RKyOE"
          
          title="Maharishi Vidya Mandir Puducherry"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      </div>
    </div>

    {/* ===== Info Cards ===== */}
    <div className="grid grid-cols-1 md:grid-cols-3 mt-16">

      {/* Academics */}
      <div className="bg-[#0b6284] text-white p-8">
        <div className="text-4xl mb-4">🎓</div>
        <h3 className="text-xl font-semibold mb-4">Academics</h3>
        <ul className="text-sm space-y-2 text-left list-disc list-inside">
          <li>STEM based learning activities</li>
          <li>Multicultural learning environment</li>
          <li>Regular interhouse competitions</li>
          <li>Individual attention</li>
          <li>Student Teacher Ratio 1:32</li>
        </ul>
      </div>

      {/* Campus */}
      <div className="bg-[#0a5876] text-white p-8">
        <div className="text-4xl mb-4">🏫</div>
        <h3 className="text-xl font-semibold mb-4">Campus</h3>
        <ul className="text-sm space-y-2 text-left list-disc list-inside">
          <li>Hi-tech labs with 100 Mbps internet</li>
          <li>Sports facilities (indoor & outdoor)</li>
          <li>Smart class rooms with Android TV</li>
          <li>Air-conditioned auditorium</li>
          <li>Capacity to accommodate 750 students</li>
        </ul>
      </div>

      {/* Why MVM */}
      <div className="bg-[#0b6284] text-white p-8">
        <div className="text-4xl mb-4">⭐</div>
        <h3 className="text-xl font-semibold mb-4">Why MVM</h3>
        <ul className="text-sm space-y-2 text-left list-disc list-inside">
          <li>Smart classes</li>
          <li>Dynamic team work</li>
          <li>Innovative teaching methodology</li>
          <li>Developing self-esteem & independence</li>
          <li>Developing social responsibility</li>
        </ul>
      </div>

    </div>
  </div>
</div> 

{/* ================= EDUCATIONAL PARTNERS ================= */}
<div className="bg-white py-20">
  <div className="max-w-7xl mx-auto px-6 text-center">

    <h2 className="text-2xl md:text-3xl font-semibold text-gray-600 mb-12">
      Our Educational Partners
    </h2>

    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8">
      {[
        "/Images/p1.jpg",
        "/Images/p2.jpg",
        "/Images/p3.jpg",
        "/Images/p4.jpg",
        "/Images/p5.jpg",
        "/Images/p6.jpg",
        "/Images/p7.jpg",
        "/Images/p8.jpg",
        "/Images/p9.jpg",
        "/Images/p10.jpg",
        
      ].map((logo, index) => (
        <div
          key={index}
          className="border border-blue-500 p-4 flex items-center justify-center hover:shadow-lg transition"
        >
          <img src={logo} alt="Partner Logo" className="h-16 object-contain" />
        </div>
      ))}
    </div>
  </div>
</div>

{/* ================= CAMPUS FACILITIES ================= */}
<div className="bg-[#f7f7f7] py-20">
  <div className="max-w-7xl mx-auto px-6 text-center">

    <h2 className="text-2xl md:text-3xl font-semibold text-gray-600 mb-14">
      Campus Facilities
    </h2>

    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-12">

      {[
        { title: "Campus", desc: "4.5 Acres sylvan surrounding", icon: "🏫" },
        { title: "Library", desc: "Well Stocked Library", icon: "📚" },
        { title: "Security", desc: "CCTV Cameras with 24x7 Security", icon: "🛡️" },
        { title: "Transports", desc: "Fleet of new buses", icon: "🚌" },
        { title: "Canteen", desc: "Hygienic veg foods", icon: "🍴" },
        { title: "ECA", desc: "15+ ECA Activities", icon: "🎭" },
        { title: "Sports", desc: "Indoor & Outdoor sports", icon: "⚽" },
        { title: "Online Payment", desc: "Student online fee payment", icon: "💳" },
      ].map((item, index) => (
        <div key={index} className="flex flex-col items-center">
          <div className="w-20 h-20 flex items-center justify-center rounded-full border-2 border-blue-500 text-3xl mb-4">
            {item.icon}
          </div>
          <h3 className="font-semibold text-gray-700">
            {item.title}
          </h3>
          <p className="text-sm text-gray-500 mt-1">
            {item.desc}
          </p>
        </div>
      ))}

    </div>
  </div>
</div>

{/* ================= VALUE ADDED EDUCATION ================= */}
<div className="bg-[#fff7e6] py-20">
  <div className="max-w-6xl mx-auto px-6 text-center">

    {/* Heading */}
    <h2 className="text-2xl md:text-3xl font-semibold text-orange-500 mb-4">
      Value-Added Education: Co-Scholastic Activities
    </h2>

    {/* Description */}
    <p className="text-gray-600 text-sm md:text-base max-w-3xl mx-auto mb-10">
      Our focus is on promoting 21st Century skills that go much beyond the
      conventional curriculum. The value-added education programme facilitates
      a gamut of activities & pursuits to bring out the latent passion and
      perfection in children.
    </p>

    <p className="text-gray-500 text-sm mb-12">
      Given below is a list of our value-added activities, and there are many more to come…
    </p>

    {/* Activities Grid */}
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">

      {[
        "Football","Interact Club","Western Dance",
        "Robotics","Experimental Sciences","Cricket",
        "Skating","Abacus","Archery",
        "Table Tennis","Silambam","Volleyball",
        "Handwriting","Yoga","Taekwondo",
        "Paper Toy Making","Handball","Clay Modelling",
        "Vocabulary","Aerobics","Chess",
        "Origami","Cricket","Carrom",
        "Gardening","Keyboard","Vocal Music",
        "Gymnastics","Sepak Takraw","Music",
        "Classical Dance","Public Speaking","School Band",
        "Literacy Club","Super Learning","Personality Development"
      ].map((item, index) => (
        <div
          key={index}
          className="bg-[#fdeccf] py-4 text-sm font-medium text-gray-700 rounded-sm shadow-sm hover:bg-[#fbd79c] transition"
        >
          {item}
        </div>
      ))}

    </div>
  </div>
</div>
 

 {/* lats  */}
   <div className="bg-white py-16 text-center">
      {/* Heading */}
      <h2 className="text-3xl font-semibold text-gray-500 mb-8">
        Stay Connected
      </h2>

      {/* Icons */}
      <div className="flex justify-center gap-6">

        {/* Facebook */}
        <a
          href="https://www.facebook.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="w-14 h-14 flex items-center justify-center rounded-full border-4 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white transition"
        >
          <FaFacebookF size={22} />
        </a>

        {/* YouTube */}
        <a
          href="https://www.youtube.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="w-14 h-14 flex items-center justify-center rounded-full border-4 border-red-600 text-red-600 hover:bg-red-600 hover:text-white transition"
        >
          <FaYoutube size={22} />
        </a>

        {/* WhatsApp */}
        <a
          href="https://wa.me/919000000000"
          target="_blank"
          rel="noopener noreferrer"
          className="w-14 h-14 flex items-center justify-center rounded-full border-4 border-green-600 text-green-600 hover:bg-green-600 hover:text-white transition"
        >
          <FaWhatsapp size={22} />
        </a>

        {/* Instagram */}
        <a
          href="https://www.instagram.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="w-14 h-14 flex items-center justify-center rounded-full border-4 border-pink-500 text-pink-500 hover:bg-pink-500 hover:text-white transition"
        >
          <FaInstagram size={22} />
        </a>

      </div>
    </div>
</>
  );
};

export default OnlineApply;
