import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, useNavigate, Navigate } from "react-router-dom";

// Components
import WelcomePage from "./components/WelcomePage";
import ModeSelectionScreen from "./components/ModeSelectionScreen";
import HomeScreen from "./components/HomeScreen";
import "./App.css";

// 1. We create an inner component to handle the Logic & Routing
//    This allows us to use the 'useNavigate' hook, which requires being inside a <Router>
function AppContent() {
  const navigate = useNavigate();
  
  // State is held here to pass between pages
  const [mode, setMode] = useState("manual");
  const [scheduledTimes, setScheduledTimes] = useState([]);

  // Handler: When user finishes welcome, go to mode selection
  const goToModeSelection = () => {
    navigate("/select-mode");
  };

  // Handler: When mode is chosen, save data and go to home
  const handleModeSelected = (selectedMode, times) => {
    setMode(selectedMode);
    setScheduledTimes(times || []);
    navigate("/home");
  };

  return (
    <div style={{ height: "100vh", width: "100vw", position: "relative" }}>
      {/* Global Background Animation */}
      <div className="animated-bg"></div>

      <Routes>
        {/* Route: Welcome Screen */}
        <Route 
          path="/" 
          element={<WelcomePage onFinish={goToModeSelection} />} 
        />

        {/* Route: Mode Selection */}
        <Route 
          path="/select-mode" 
          element={<ModeSelectionScreen onProceed={handleModeSelected} />} 
        />

        {/* Route: Home Screen (Protected/Main View) */}
        <Route 
          path="/home" 
          element={<HomeScreen mode={mode} scheduledTimes={scheduledTimes} />} 
        />

        {/* Fallback: Redirect unknown URLs to Welcome */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}

// 2. The Main App Component just sets up the Router
function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;