import React from "react";
import overviewImg from "../../assets/images/m-founder.jpg";
import { Link } from "react-router-dom";

const Founder = () => {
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
              Founder
            </h1>
          </div>
        </div>
      </div>
      {/* image  */}
      <div className="max-w-7xl mx-auto px-6 md:px-16 pt-6">
        <div className="flex justify-end text-sm font-medium">
          <Link to="/" className="text-gray-600 hover:text-red-600 transition">
            HOME
          </Link>
          <span className="mx-2 text-gray-400">/</span>
          <span className="text-red-600 font-semibold">Founder</span>
        </div>
      </div>

      {/* text  */}
      <div className="max-w-7xl mx-auto px-6 md:px-16 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          {/* LEFT CONTENT */}
          <div>
            <h2 className="text-3xl font-bold text-red-600 mb-4">
              MAHARISHI MAHESH YOGI
            </h2>

            <p className="text-gray-700 leading-relaxed mb-4">
              A great sage, His Holiness Maharishi Mahesh Yogi is the founder of
              Transcendental Meditation, the Science of Creative Intelligence
              and the illuminating Force for all the Maharishi Vidya Mandir
              Schools in India.  </p>
               <p className="text-gray-700 leading-relaxed mb-4"> Born on 12th January, 1917 at Jabalpur in Madhya
              Pradesh, Maharishi Mahesh Yogi, is one of the foremost teachers of
              Meditation. Since he began teaching meditation in 1955, his
              Transcendental Meditation (TM) movement witnessed rapid growth and
              since then TM is being practiced by an estimated 10 million
              people. A worldwide movement known as “Spiritual Regeneration
              Movement” (SRM) was initially established at Chennai by
              Maharishiji in 1957 with a view to transform the life of all human
              beings.</p> 
              <p className="text-gray-700 leading-relaxed mb-4"> Consciousness based Education, introduced in 1971 by
              Maharishi Mahesh Yogi, is unique in its ability to effectively
              develop the total brain potential of every student. Consciousness
              – Based Education, awakens and integrates the total brain through
              regular practice of Transcendental Meditation. It automatically
              develops coherent brain functioning, bringing holistic benefits to
              all aspects of student's life.</p>
           
          </div>

          {/* RIGHT IMAGE */}
          <div className="w-full h-[520px] overflow-hidden rounded-lg shadow-lg">
            <img
              src="/Images/founderimage.jpg"
              alt="School Library"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default Founder;
