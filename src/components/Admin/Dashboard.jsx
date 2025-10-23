import React from "react";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import BlogManagement from "./BlogManagement";

export default function Dashboard() {
  return (
    <div className="d-flex">
      <Sidebar />
      <div className="flex-grow-1">
        <Topbar />
        <BlogManagement />
      </div>
    </div>
  );
}
