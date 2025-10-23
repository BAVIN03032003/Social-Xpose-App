import React from "react";
import { Nav } from "react-bootstrap";

export default function Sidebar() {
  return (
    <div className="bg-dark text-white vh-100 p-3" style={{ width: "250px" }}>
      <h4 className="mb-4">Admin Panel</h4>
      <Nav className="flex-column">
        <Nav.Link href="/dashboard" className="text-white">Dashboard</Nav.Link>
        <Nav.Link href="/blogs" className="text-white">Manage Blogs</Nav.Link>
      </Nav>
    </div>
  );
}
