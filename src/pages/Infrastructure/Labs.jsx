import React from "react";
import overviewImg from "../../assets/images/m-labs.jpg";
import { Link } from "react-router-dom";

const Labs = () => {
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
              Labs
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
          <span className="text-red-600 font-semibold">LAB</span>
        </div>
      </div>

      {/* teXt  */}
      <div className="max-w-7xl mx-auto px-6 md:px-16 py-14 space-y-20">
        {/* ===== 1. COMPUTER LAB (Text Left | Image Right) ===== */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-3xl font-bold text-red-600 mb-4">
              Computer Lab
            </h2>
            <p className="text-gray-700 leading-relaxed">
              MVM has well designed and self-contained students’ computer lab
              that is operated by a well-educated and qualified faculty and has
              one on one access, meaning each student is provided with one
              computer for learning. The computers in the school lab have been
              updated with suitable software, allowing students to compile and
              run programs according to the curriculum. We've invested in new
              ERP software to bring MVM's teaching, learning and working
              practices up to modern technical standards.
            </p>
          </div>

          <img
            src="/Images/lab1.jpg"
            alt="Computer Lab"
            className="w-full h-[340px] object-cover rounded-lg shadow-lg"
          />
        </div>

        {/* ===== 2. JUNIOR SCIENCE LAB (Image Left | Text Right) ===== */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <img
            src="/Images/lab2.jpg"
            alt="Junior Science Lab"
            className="w-full h-[340px] object-cover rounded-lg shadow-lg"
          />

          <div>
            <h2 className="text-3xl font-bold text-red-600 mb-4">
              Junior Science Lab
            </h2>
            <p className="text-gray-700 leading-relaxed">
              MVM has a well-designed, spacious and well-equipped science lab.
              It is equipped with all of the necessary equipment to reinforce
              scientific and experimental principles and aid in the development
              of investigative skills. To meet the needs of students, there are
              models, maps, apparatus, sets and experimental gadgets, as well as
              the most accurate digital measuring instruments available for
              measuring chemicals. All of the lab's equipment and specimens are
              available for school students to use under close supervision. This
              is a place where our students have the opportunity to 'discover'
              before being 'told.' The use of lab facilities allows children to
              create models and projects.
            </p>
          </div>
        </div>

        {/* ===== 3. DIGITAL CLASSROOM (Same as 1st) ===== */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-3xl font-bold text-red-600 mb-4">
              Math Lab
            </h2>
            <p className="text-gray-700 leading-relaxed">
              The MVM school has developed a well-equipped Mathematics
              Laboratory with a wide range of mathematical teaching aids such as
              models, games, maps, CDs, books, and other materials that are
              beneficial to successful learning. Teachers place a strong
              emphasis on the mathematical method, which includes problem
              solving with real-life scenarios, thinking, reflecting and
              communicating, as well as the selection of suitable computational
              methods, techniques, and the use of mathematical vocabulary that
              extends students' knowledge beyond the curriculum. The math lab
              provides students with the ability to learn mathematics by doing.
              Students may use the exercises to construct and test theories, as
              well as generalize observable patterns through imagining,
              controlling and reasoning.
            </p>
          </div>

          <img
            src="/Images/lab3.jpg"
            alt="Math Lab"
            className="w-full h-[340px] object-cover rounded-lg shadow-lg"
          />
        </div>

        {/* ===== 4. MATHEMATICS LAB (Same as 2nd) ===== */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <img
            src="/Images/lab4.png"
            alt="Mathematics Lab"
            className="w-full h-[340px] object-cover rounded-lg shadow-lg"
          />

          <div>
            <h2 className="text-3xl font-bold text-red-600 mb-4">
              Robotics Lab
            </h2>
            <p className="text-gray-700 leading-relaxed">
              MVM's Robotics Lab is a vital part of the school. It's all about
              learning new technology and putting them to use in real-world
              situations. The key concept is to use robotics to demonstrate a
              realistic way of studying classroom subjects. When students
              program physical robots, they gain a better understanding of the
              complexities and capabilities of robots. They learn the skills
              necessary to write detailed and accurate instructions while having
              fun and learning valuable lessons.
            </p>
          </div>
        </div>

        {/* ===== 5. ROBOTICS LAB (Same as 3rd) ===== */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-3xl font-bold text-red-600 mb-4">
              Language Lab
            </h2>
            <p className="text-gray-700 leading-relaxed">
              The aim of a language lab in MVM is to get students to actively
              engage in language learning activities and to give them more
              practice time than they would get in a typical classroom setting.
              Students and staff members use the Laboratory for a variety of
              self-improvement and soft skill learning tasks. The main advantage
              of a language lab is that it allows each student to spend more
              time actively communicating and learning during class. MVM aims to
              instill trust in students so that they can communicate and present
              in English, Tamil, Hindi and French.
            </p>
          </div>

          <img
            src="/Images/lab5.jpg"
            alt="Robotics Lab"
            className="w-full h-[340px] object-cover rounded-lg shadow-lg"
          />
        </div>
      </div>
    </>
  );
};

export default Labs;
