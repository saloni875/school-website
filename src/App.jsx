import React from 'react';

import 'bootstrap/dist/css/bootstrap.min.css';
import { Navbar, Nav, Container } from "react-bootstrap";
import HeaderTop from './components/headerTop';
import NavbarMain from './components/NavbarMain';
import HeroSection from './components/HeroSection';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <HeaderTop />
      <NavbarMain />
      <HeroSection />
      < Footer />
    </>
  );
}

export default App;

