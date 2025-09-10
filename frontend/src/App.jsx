import React from "react";   // 👈 add this line
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import ReportForm from "./pages/ReportForm";
import Search from "./pages/Search";
import ReportDetail from "./pages/ReportDetail";
import ReportsList from "./pages/ReportsList";
import MapView from "./pages/MapView";


function App() {
  return (
    <Router>
      <Navbar />
      <div className="p-6">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/report" element={<ReportForm />} />
          <Route path="/search" element={<Search />} />
          <Route path="/report/:id" element={<ReportDetail />} />
          
          <Route path="/map" element={<MapView />} />   
            <Route path="/reports" element={<ReportsList />} />   {/* ✅ Add this */}
        </Routes>
      </div>
    </Router>
  );
}

export default App;
