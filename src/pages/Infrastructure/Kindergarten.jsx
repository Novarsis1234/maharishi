import React from "react";
import overviewImg from "../../assets/images/m-Kindergarten.jpg";
import { Link } from "react-router-dom";

const Kindergarten = () => {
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
              Kindergarten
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
          <span className="text-red-600 font-semibold">KINDERGARTEN</span>
        </div>
      </div>

      {/* ================= TOP SECTION ================= */}
      <div className="max-w-7xl mx-auto px-6 md:px-16 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          {/* LEFT CONTENT */}
          <div>
            <h2 className="text-3xl font-bold text-red-600 mb-4">
              Kindergarten
            </h2>

            <p className="text-gray-700 leading-relaxed mb-4">
              MVM aims to develop leaders, champions and achievers in this
              competitive world. Spacious classrooms with colourful wall
              paintings and CCTV and PAS are available at the school. For the
              benefit of the children, we provide visual content for each
              lesson. With Montessori learning kits, children learn the concepts
              by doing in a ‘play way' method. We have a separate book shelf for
              each student. A 65-inch Android television with high-speed
              internet access is in every classroom. A well-equipped playroom
              with a soft base is available at MVM.
            </p>

            
          </div>

          {/* RIGHT IMAGE */}
          <div className="w-full h-[320px] overflow-hidden rounded-lg shadow-lg">
            <img
              src="/Images/librarry.jpg"
              alt="School Library"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>  

      {/* gallery  */}
      <div className="max-w-7xl mx-auto px-6 md:px-16 py-14">
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

    {[
      { img: "/Images/kindergarten1.jpg", title: "COMFORTABLE DESK AND CHAIR" },
      { img: "/Images/kindergarten2.jpg", title: "SPACIOUS AND GOOD VENTILATION CLASSROOM" },
      { img: "/Images/kindergarten3.jpg", title: "STUDENTS INDIVIDUAL BOOK SHELF" },

      { img: "/Images/kindergarten4.jpg", title: "SMART CLASSROOM WITH ANDROID T.V" },
      { img: "/Images/kindergarten5.jpg", title: "SOFT FLOOR PLAYROOM" },
      { img: "/Images/kindergarten6.jpg", title: "CCTV AND SPEAKER" },

      { img: "/Images/kindergarten7.jpg", title: "GOOD COLLECTION OF MONTESSORI ITEMS" },
      { img: "/Images/kindergarten8.jpg", title: "KG PLAY PARK" },
      { img: "/Images/kindergarten9.jpg", title: "DEDICATED CARETAKER" },

     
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

export default Kindergarten;
