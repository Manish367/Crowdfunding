import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { initReveal } from './utils/reveal.js';
import './animations.css';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import LoginModal from './components/modals/LoginModal.jsx';
import DonateModal from './components/modals/DonateModal.jsx';
import ReferModal from './components/modals/ReferModal.jsx';
import ScrollTopButton from './components/ScrollTopButton.jsx';

import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import BrowseFundraiser from './pages/BrowseFundraiser.jsx';
import BecomeFundraiser from './pages/BecomeFundraiser.jsx';
import FundraiserDetail from './pages/FundraiserDetail.jsx';
import Projects from './pages/Projects.jsx';
import ProjectCategories from './pages/ProjectCategories.jsx';
import SuccessStory from './pages/SuccessStory.jsx';
import Faq from './pages/Faq.jsx';
import Contact from './pages/Contact.jsx';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  useEffect(() => initReveal(), []);

  return (
    <div className="page-wraper">
      <ScrollToTop />
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about-us" element={<About />} />
        <Route path="/browse-fundraiser" element={<BrowseFundraiser />} />
        <Route path="/become-a-fundraiser" element={<BecomeFundraiser />} />
        <Route path="/fundraiser/:id" element={<FundraiserDetail />} />
        <Route path="/project" element={<Projects />} />
        <Route path="/project-categories" element={<ProjectCategories />} />
        <Route path="/project-story" element={<SuccessStory />} />
        <Route path="/faq" element={<Faq />} />
        <Route path="/contact-us" element={<Contact />} />
        <Route path="*" element={<Home />} />
      </Routes>
      <Footer />
      <LoginModal />
      <DonateModal />
      <ReferModal />
      <ScrollTopButton />
    </div>
  );
}
