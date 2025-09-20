import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Sidebar from "./Components/sidebar";
import Email from "./Components/email";
import Billing from "./Components/billing";
import Settings from "./Components/setting";
import Domain from "./Components/domain";
import Header from "./Components/header";
import Login from "./Components/login";
import "./App.css";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  
  function handleLogin() {
  setIsLoggedIn(true);
}



  return (
    <Router>
      <Routes>
        {/* Login Route */}
       <Route path="/login" element={<Login onLogin={handleLogin} />} />

        {/* Dashboard Routes */}
        <Route
          path="/*"
          element={
            isLoggedIn ? (
              <div>
                <div className="header">
                  <Header />
                </div>
                <div className="container">
                  <div className="navbar">
                    <Sidebar />
                  </div>
                  <div className="new-sidebar flex-1 bg-gray-100 min-h-screen">
                    <Routes>
                      <Route path="/domain" element={<Domain />} />
                      <Route path="/email" element={<Email />} />
                      <Route path="/billing" element={<Billing />} />
                      <Route path="/settings" element={<Settings />} />
                      {/* Default Dashboard Page */}
                      <Route path="/" element={<Navigate to="/domain" />} />
                    </Routes>
                  </div>
                </div>
              </div>
            ) : (
              // If not logged in → redirect to login
              <Navigate to="/login" />
            )
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
