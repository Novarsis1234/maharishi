import React from "react";
import { Link } from "react-router-dom";

const infrastructureData = [
  {
    title: "Main Block",
    image: "/Images/homeinfrastructure1.jpg",
    link: "/infrastructure/main-block",
  },
  {
    title: "Pre-Primary Block",
    image: "/Images/homeinfrastructure2.jpg",
    link: "/infrastructure/pre-primary",
  },
  {
    title: "Kindergarten Classroom",
    image: "/Images/homeinfrastructure3.jpg",
    link: "/infrastructure/kindergarten-classroom",
  },
  {
    title: "Kindergarten Playroom",
    image: "/Images/homeinfrastructure4.jpg",
    link: "/infrastructure/kindergarten-playroom",
  },
  {
    title: "Digital Classroom",
    image: "/Images/homeinfrastructure5.jpg",
    link: "/infrastructure/digital-classroom",
  },
  {
    title: "Computer Lab",
    image: "/Images/homeinfrastructure6.jpg",
    link: "/infrastructure/computer-lab",
  },
  {
    title: "Robotics Lab",
    image: "/Images/homeinfrastructure7.jpg",
    link: "/infrastructure/robotics-lab",
  },
  {
    title: "Science Lab",
    image: "/Images/homeinfrastructure8.jpg",
    link: "/infrastructure/science-lab",
  },
  {
    title: "Math Lab",
    image: "/Images/homeinfrastructure9.jpg",
    link: "/infrastructure/math-lab",
  },
  {
    title: "Library",
    image: "/Images/homeinfrastructure10.jpg",
    link: "/infrastructure/library",
  },
  {
    title: "Dance Hall",
    image: "/Images/homeinfrastructure11.jpg",
    link: "/infrastructure/dance-hall",
  },
  {
    title: "Reception",
    image: "/Images/homeinfrastructure12.jpg",
    link: "/infrastructure/reception",
  },
  {
    title: "Auditorium",
    image: "/Images/homeinfrastructure13.jpg",
    link: "/infrastructure/auditorium",
  },
  {
    title: "Safe & Secure Transport",
    image: "/Images/homeinfrastructure14.jpg",
    link: "/infrastructure/transport",
  },
  {
    title: "Kindergarten Play Park",
    image: "/Images/homeinfrastructure15.jpg",
    link: "/infrastructure/play-park",
  },
  {
    title: "School Playground",
    image: "/Images/homeinfrastructure16.jpg",
    link: "/infrastructure/playground",
  },
];

const InfrastructureGrid = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">

        {infrastructureData.map((item, index) => (
          <Link
            to={item.link}
            key={index}
            className="group bg-white shadow-md hover:shadow-xl transition overflow-hidden"
          >
            {/* IMAGE */}
            <div className="relative overflow-hidden">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-52 object-cover group-hover:scale-110 transition duration-500"
              />

              {/* ICON CIRCLE */}
              <div className="absolute bottom-[-28px] left-1/2 -translate-x-1/2 bg-white w-14 h-14 rounded-full flex items-center justify-center shadow">
                <span className="text-orange-500 font-bold text-xl">🏫</span>
              </div>
            </div>

            {/* YELLOW FOOTER */}
            <div className="bg-yellow-400 pt-10 pb-6 text-center relative">
              <h3 className="font-semibold text-sm uppercase tracking-wide">
                {item.title}
              </h3>

              {/* PLUS BUTTON */}
              <div className="absolute bottom-[-14px] left-1/2 -translate-x-1/2 bg-white w-7 h-7 rounded-full flex items-center justify-center shadow text-lg font-bold">
                +
              </div>
            </div>
          </Link>
        ))}

      </div>
    </div>
  );
};

export default InfrastructureGrid;
