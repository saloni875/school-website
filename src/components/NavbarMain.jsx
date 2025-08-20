import React from 'react';
import { Navbar, Nav, Container } from 'react-bootstrap';

function NavbarMain() {
    return ( 
        <>
        <Navbar  bg="light" sticky="top">
      <Container>
        <Navbar.Brand href="#"><strong>GNS Public School</strong></Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link href="#">Home</Nav.Link>
            <Nav.Link href="#">About</Nav.Link>
            <Nav.Link href="#">Facilities</Nav.Link>
            <Nav.Link href="#">Gallery</Nav.Link>
            <Nav.Link href="#">Admission</Nav.Link>
            <Nav.Link href="#">Contact</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
        </>
     );
}

export default NavbarMain;