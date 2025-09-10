import React from "react";   // 👈 add this line
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-gray-900 text-white p-4 flex justify-between">
      <h1 className="text-xl font-bold">Crime Reporting</h1>
      <div className="space-x-4">
        <Link to="/">Dashboard</Link>
        <Link to="/report">New Report</Link>
        <Link to="/search">Search</Link>
        <Link to="/map">Map</Link>

      </div>
    </nav>
  );
}
