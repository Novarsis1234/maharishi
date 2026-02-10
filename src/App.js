import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/home/Home';
import Contact from './pages/contact/Contact';
import Footer from './components/Footer';
import './App.css';
import Login from './pages/user/Login';
import Regsiter from './pages/user/Regsiter';

import UserDashboard from './pages/user/UserDashboard';
import ScrollToTop from './pages/TopToBack/ScrollToTop';
import Top from './pages/TopToBack/Top';
import OtpVerification from './pages/user/OtpVerification';
import MyProfile from './pages/user/Myrpofile';
import MyCourse from './pages/user/MyCourse';
import MyJob from './pages/user/MyJob';
import Header from './components/Header';
import Overview from './pages/Infrastructure/Overview';
import Classroom from './pages/Infrastructure/Classroom';
import Labs from './pages/Infrastructure/Labs';
import Library from './pages/Infrastructure/Library';
import Kindergarten from './pages/Infrastructure/Kindergarten';
import Artroom from './pages/Infrastructure/Artroom';
import Sports from './pages/Infrastructure/Sports';
import Auditorium from './pages/Infrastructure/Auditorium';
import Transport from './pages/Infrastructure/Transport';
import SchoolHistory from './pages/about/SchoolHistory';
import VisionMission from './pages/about/VisionMission';
import Values from './pages/about/Values';
import Founder from './pages/about/Founder';
import ChairmanMessage from './pages/about/ChairmanMessage';
import PrincipalMessage from './pages/about/PrincipalMessage';
import Institutions from './pages/about/Institutions';
import EnhancedCurriculum from './pages/acadmic/EnhancedCurriculum';
import TechnologicalEdge from './pages/acadmic/TechnologicalEdge';
import AssessmentRemediation from './pages/acadmic/AssessmentRemediation';
import AcadmicInfo from './pages/acadmic/AcadmicInfo';
import Whymvm from './pages/admission/Whymvm';
import AdmissionProcedure from './pages/admission/AdmissionProcedure';
import Rules from './pages/admission/Rules';
import Prospectus from './pages/admission/Prospectus';
import FAQs from './pages/admission/FAQs';
import Support from './pages/admission/Support';
import Programmers from './pages/admission/Programmers';
import MathQuiz from './pages/connect/MathQuiz';
import Curriculum from './pages/connect/Curriculum';
import Newsletters from './pages/connect/Newsletters';
import Forms from './pages/connect/Forms';
import Webcom from './pages/navbar/Webcom';
import SchoolInformation from './pages/navbar/SchoolInformation';
import SportsPAge from './pages/Lifemvm/SportsPAge';
import ExtraCurriculur from './pages/Lifemvm/ExtraCurriculur';
import HouseSystem from './pages/Lifemvm/HouseSystem';
import ScoutGuides from './pages/Lifemvm/ScoutGuides';
import Yoga from './pages/Lifemvm/Yoga';
import Clubs from './pages/Lifemvm/Clubs';
import Health from './pages/Lifemvm/Health';
import Safety from './pages/Lifemvm/Safety';
import Parenting from './pages/Lifemvm/Parenting';
import MobileApp from './pages/Lifemvm/MobileApp';
import MVMPartners from './pages/Lifemvm/MVMPartners';
import SchoolUniform from './pages/Lifemvm/SchoolUniform';
import Video from './pages/connect/Video';
import FeePayment from './pages/navbar/FeePayment';
import Sitemap from './pages/navbar/Sitemap';
import OnlineApply from './pages/navbar/OnlineApply';
import Carrier from './pages/quicklinks/Carrier';
import CarrierApply from './pages/quicklinks/CarrierApply';



const App = () => {
  return (
    <>
    <Header />
    <ScrollToTop />
        <Routes>
        {/* General Pages */}
        <Route path="/" element={<Home />} />
      
        <Route path="/contact" element={<Contact />} />
    
         {/* about  */}
        <Route path="/schoolhistory" element={<SchoolHistory />} />
        <Route path="/vision" element={<VisionMission />} />
        <Route path="/value" element={<Values />} />
        <Route path="/founder" element={<Founder />} />
        <Route path="/chairman" element={<ChairmanMessage />} />
        <Route path="/principal" element={<PrincipalMessage />} />
        <Route path="/institutions" element={<Institutions />} />

        {/* acadmic  */}
         <Route path="/enhancedcurriculum" element={<EnhancedCurriculum />} />
         <Route path="/technological" element={<TechnologicalEdge />} />
         <Route path="/assessment" element={<AssessmentRemediation />} />
         <Route path="/acadmic" element={<AcadmicInfo />} />


         {/* admission  */}
          <Route path="/whymvm" element={<Whymvm />} />
          <Route path="/admission" element={<AdmissionProcedure />} />
          <Route path="/rules" element={<Rules />} />
          <Route path="/prospectus" element={<Prospectus />} />
          <Route path="/faqs" element={<FAQs />} />
          <Route path="/support" element={<Support />} />
          <Route path="/programmers" element={<Programmers />} />

        {/* infrastuructue  */}
        <Route path="/overview" element={<Overview />} />
        <Route path="/classroom" element={<Classroom />} />
        <Route path="/labs" element={<Labs />} />
        <Route path="/library" element={<Library />} />
        <Route path="/kindergarten" element={<Kindergarten />} />
        <Route path="/artroom" element={<Artroom />} />
        <Route path="/sports" element={<Sports />} />
        <Route path="/auditorium" element={<Auditorium />} />
        <Route path="/transport" element={<Transport />} />

        {/* connect  */}
         <Route path="/maths" element={<MathQuiz />} />
         <Route path="/curriculum" element={<Curriculum />} />
         <Route path="/newletters" element={<Newsletters />} />
         <Route path="/forms" element={<Forms />} />
         <Route path="/video" element={<Video />} />

         {/* navbar  */}
         <Route path="/webcom" element={<Webcom />} />
         <Route path="/schoolinformation" element={<SchoolInformation />} />
         <Route path="/feepayments" element={<FeePayment />} />
         <Route path="/sitemap" element={<Sitemap />} />
         <Route path="/onlineapply" element={<OnlineApply />} />

         {/* quicksLink  */}
         <Route path="/carrier" element={<Carrier />} />
         <Route path="/carrierapply" element={<CarrierApply />} />

         {/* lifemvm */}
          <Route path="/sportpage" element={<SportsPAge />} />
          <Route path="/extra" element={<ExtraCurriculur />} />
          <Route path="/housesystem" element={<HouseSystem />} />
          <Route path="/scout" element={<ScoutGuides />} />
          <Route path="/yoga" element={<Yoga />} />
          <Route path="/clubs" element={<Clubs />} />
          <Route path="/healthpage" element={<Health />} />
          <Route path="/safety" element={<Safety />} />
          <Route path="/parents" element={<Parenting />} />
          <Route path="/mobileapp" element={<MobileApp />} />
          <Route path="/schooluniform" element={<SchoolUniform />} />
          <Route path="/mvmpartners" element={<MVMPartners />} />
          
        
         {/* Auth */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Regsiter />} />
        <Route path="/otpverify" element={<OtpVerification />} />

        {/* User Dashboard */}
        <Route path="/user" element={<UserDashboard />}>
          <Route path="myprofile" element={<MyProfile />} />
          <Route path="myjobs" element={<MyJob />} />
          <Route path="mycourses" element={<MyCourse />} />
        </Route>

      </Routes>
        <Top />
      <Footer />
    </>
  );
};

export default App;
