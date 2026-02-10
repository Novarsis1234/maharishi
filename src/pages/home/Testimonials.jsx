import React, { useEffect, useState } from "react";

/* ================= TESTIMONIAL DATA ================= */
const testimonials = [
  {
    name: "G. Abirami",
    role: "Mother (Sahana Rajesh - VII)",
    img: "/Images/test1.jpeg",
    text: `Under these difficult circumstances the school had started its new academic
    session with online classes. We are quite happy and satisfied with this initiative.
    It has motivated my child to attend the class with the same spirit as she attends
    the school. The school management and teachers deserve appreciation for their
    dedication and support during these challenging times.`,
  },
  {
    name: "R. Kumar",
    role: "Parent (Grade V)",
    img: "/Images/test2.jpeg",
    text: `The teachers are extremely supportive and the digital learning methods
    helped my child stay motivated and confident. The structured approach and
    continuous feedback system is truly commendable.`,
  },
  {
    name: "S. Lakshmi",
    role: "Parent (Grade IX)",
    img: "/Images/test3.jpg",
    text: `MVM provides a balanced education with strong academics and co-curricular
    activities. I am highly satisfied with the school’s discipline, teaching quality,
    and overall learning environment.`,
  },
];

const Testimonials = () => {
  const [index, setIndex] = useState(0);

  /* ================= AUTO SLIDE (ONLY TESTIMONIALS) ================= */
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

      {/* ================= LEFT TESTIMONIAL ================= */}
      <div>
        <h2 className="text-3xl font-bold text-red-600 mb-6">
          Testimonials
        </h2>

        <div className="flex gap-6 items-start">

          {/* Profile Card */}
          <div className="bg-white shadow-lg p-4 w-full max-w-[700px] text-center">
            <img
              src={testimonials[index].img}
              alt={testimonials[index].name}
              className="w-full h-[220px] object-cover mb-4"
            />
            <h4 className="font-semibold text-lg">
              {testimonials[index].name}
            </h4>
            <p className="text-xs text-gray-600">
              {testimonials[index].role}
            </p>
          </div>

          {/* Testimonial Text (Scrollable) */}
          <div className="relative max-w-md h-[220px] overflow-y-auto pr-3 scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100">
            <span className="text-7xl text-gray-200 absolute -top-6 -left-4">
              “
            </span>

            <p className="text-gray-700 leading-relaxed text-sm pl-6">
              {testimonials[index].text}
            </p>

            <span className="text-7xl text-gray-200 absolute bottom-0 right-0">
              ”
            </span>
          </div>

        </div>

        {/* Dots */}
        <div className="flex gap-2 mt-6">
          {testimonials.map((_, i) => (
            <span
              key={i}
              className={`h-2 w-6 rounded-full ${
                i === index ? "bg-sky-500" : "bg-gray-300"
              }`}
            ></span>
          ))}
        </div>
      </div>

      {/* ================= RIGHT FIXED VIDEO ================= */}
      <div className="bg-orange-500 p-6">
        <div className="relative overflow-hidden aspect-video">
          <iframe
            src="https://www.youtube.com/embed/Xl_GimETm3A"
           
            title="MVM Campus Video"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="w-full h-full"
          ></iframe>
        </div>

        {/* Video Text */}
        <div className="mt-4 text-white">
          <h3 className="text-xl font-bold">Discover</h3>
          <p className="text-sm">
            modern pedagogy laced <br /> with traditional values...
          </p>
        </div>
      </div>

    </div>
  );
};

export default Testimonials;
