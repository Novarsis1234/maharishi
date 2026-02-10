import React from "react";
import overviewImg from "../../assets/images/m-yoga.jpg";
import { Link } from "react-router-dom";

const Yoga = () => {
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
              Yoga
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
          <span className="text-red-600 font-semibold">YOGA</span>
        </div>
      </div>

      {/* ================= TOP SECTION ================= */}
      <div className="max-w-7xl mx-auto px-6 md:px-16 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          {/* LEFT CONTENT */}
          <div>
            <h2 className="text-3xl font-bold text-red-600 mb-4">Yoga</h2>

            <p className="text-gray-700 leading-relaxed mb-4">
              The word “Yoga” gets its derivation from the Sanskrit word “yuj”
              meaning unity or oneness, implying that it is the unity or merger
              of the consciousness of the individual with the universe.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              Yoga and Meditation are a way of life for the MVM, aiming to build
              a healthy mind, body and soul. It involves a broad range of
              practices, including meditation, contemplation, prayer and mantra,
              as well as the preparatory practices leading up to these. Yoga &
              Meditation also explore all of the levels of reality and
              self-construction, including the gross (vaishvanara), subtle
              (taijasa), causal (prajna) and the absolute (turiya), as reflected
              in the OM Mantra. Finally, Yoga & Meditation lead one to the
              direct experience of the absolute, pure and eternal centre of
              consciousness.
            </p>
          </div>

          {/* RIGHT IMAGE */}
          <div className="w-full h-[420px] overflow-hidden rounded-lg shadow-lg">
            <img
              src="/Images/yoga.jpg"
              alt="School Library"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Yoga;
