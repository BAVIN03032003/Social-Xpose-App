import React from "react";
import { Navbar, Container } from "react-bootstrap";

export default function Topbar() {
  return (
    <Navbar bg="light" expand="lg" className="shadow-sm mb-4">
      <Container fluid>
        <Navbar.Brand>Blog Admin Dashboard</Navbar.Brand>
      </Container>
    </Navbar>
  );
}
