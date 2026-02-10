import React from "react";
import { Link } from "react-router-dom";
import overviewImg from "../../assets/images/sitemap.jpg";


const Sitemap = () => {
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
             Sitemap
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
           SITEMAP
          </span>
        </div>
      </div> 
    <div className="max-w-7xl mx-auto px-6 md:px-16 py-16">

      {/* ===== ABOUT US ===== */}
      <Section title="ABOUT US">
        <Item to="/about/history">History of the School</Item>
        <Item to="/about/vision-mission">Vision & Mission</Item>
        <Item to="/about/values">Values</Item>
        <Item to="/about/founder">Founder</Item>
        <Item to="/about/chairman-message">Chairman Message</Item>
        <Item to="/about/principal-message">Principal Message</Item>
        <Item to="/about/institutions">Institutions</Item>
        <Item to="/contact">Contact</Item>
        <Item to="/careers">Careers</Item>
        <Item to="/brochure">Download Brochure</Item>
      </Section>

      {/* ===== ACADEMICS ===== */}
      <Section title="ACADEMICS">
        <Item to="/academics/curriculum">Enhanced Curriculum</Item>
        <Item to="/academics/technology">Technological Edge</Item>
        <Item to="/academics/assessment">Assessment & Remediation</Item>
        <Item to="/academics/calendar">Academic Calendar</Item>
      </Section>

      {/* ===== LIFE @ MVM ===== */}
      <Section title="LIFE @ MVM">
        <Item to="/life/sports">Sports</Item>
        <Item to="/life/eca">ECA Activities</Item>
        <Item to="/life/house-system">House System</Item>
        <Item to="/life/scout-guides">Scout & Guides</Item>
        <Item to="/life/yoga">Yoga & Meditation</Item>
        <Item to="/life/clubs">Clubs</Item>
        <Item to="/life/health">Health & Hygiene</Item>
        <Item to="/life/safety">Safety & Security</Item>
        <Item to="/life/parenting">Parenting with Parents</Item>
        <Item to="/mobile-app">Mobile App</Item>
        <Item to="/school-uniform">School Uniform</Item>
        <Item to="/mvm-partners">MVM Partners</Item>
      </Section>

      {/* ===== ADMISSIONS ===== */}
      <Section title="ADMISSIONS">
        <Item to="/admissions/programmes">Programmes</Item>
        <Item to="/admissions/why-mvm">Why MVM</Item>
        <Item to="/admissions/procedure">Admission Procedure</Item>
        <Item to="/admissions/rules">Rules & Regulation</Item>
        <Item to="/admissions/prospectus">Prospectus</Item>
        <Item to="/admissions/enquiry">Online Enquiry</Item>
        <Item to="/admissions/faqs">FAQs</Item>
        <Item to="/admissions/visit">Support / Visit Campus</Item>
      </Section>

      {/* ===== INFRASTRUCTURE ===== */}
      <Section title="INFRASTRUCTURE">
        <Item to="/infrastructure/overview">Overview</Item>
        <Item to="/infrastructure/classroom">Classroom</Item>
        <Item to="/infrastructure/labs">Labs</Item>
        <Item to="/infrastructure/library">Library</Item>
        <Item to="/infrastructure/kindergarten">Kinder Garten</Item>
        <Item to="/infrastructure/art-room">Art Room</Item>
        <Item to="/infrastructure/sports-ground">Sports Ground</Item>
        <Item to="/infrastructure/auditorium">Auditorium & Cafeteria</Item>
        <Item to="/infrastructure/transport">Transport</Item>
      </Section>

      {/* ===== USEFUL LINKS ===== */}
      <Section title="USEFUL LINKS">
        <Item to="/useful/national-digital-library">National Digital Library</Item>
        <Item to="/useful/digital-museum">Digital Museum & Zoo</Item>
        <Item to="/useful/pronunciation">English Pronunciation</Item>
        <Item to="/useful/magazines">Digital Learning Magazines</Item>
        <Item to="/useful/puzzles">Puzzles & Games</Item>
        <Item to="/useful/math-puzzles">Math Puzzles (Grade 6–8)</Item>
        <Item to="/useful/riddles">Math Riddles (1–5)</Item>
        <Item to="/useful/science-crossword">Science Crossword</Item>
        <Item to="/useful/thirukkural">Tamil Thirukkural</Item>
        <Item to="/useful/hindi-learning">Hindi Learning</Item>
      </Section>

      {/* ===== CONNECT ===== */}
      <Section title="CONNECT">
        <Item to="/news" highlight>MVM News</Item>
        <Item to="/downloads" highlight>Downloads</Item>
        <Item to="/gallery" highlight>Gallery</Item>
        <Item to="/announcements">Announcements</Item>
        <Item to="/curriculum">Curriculum</Item>
        <Item to="/photo-gallery">Photo Gallery</Item>
        <Item to="/video-gallery">Video Gallery</Item>
        <Item to="/events">Events</Item>
        <Item to="/newsletter">Newsletter</Item>
        <Item to="/forms">Forms</Item>
        <Item to="/apps/school">MVM School App</Item>
        <Item to="/apps/resources">MVM Resources App</Item>
        <Item to="/apps/story">MVM Story App</Item>
      </Section>

      {/* ===== GENERAL ===== */}
      <Section title="GENERAL">
        <Item to="/school-information">School Information</Item>
        <Item to="/web-compliance">Web Compliance</Item>
        <Item to="/story-time">Story Time</Item>
        <Item to="/login">MVM Resources Login</Item>
      </Section>

    </div> 
    </>
  );
};

export default Sitemap;

/* ===== REUSABLE COMPONENTS ===== */

const Section = ({ title, children }) => (
  <div className="mb-10">
    <h2 className="text-xl font-bold mb-4">{title}</h2>
    <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
      {children}
    </div>
  </div>
);

const Item = ({ to, children, highlight }) => (
  <Link
    to={to}
    className={`hover:text-red-600 transition ${
      highlight ? "text-red-600 font-semibold" : "text-gray-800"
    }`}
  >
    ▸ {children}
  </Link>
);
