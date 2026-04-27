import React, { useState } from "react";

function ModeSelectionScreen({ onProceed }) {
  const [selectedMode, setSelectedMode] = useState("manual");
  const [timeText, setTimeText] = useState("");

  const handleProceed = () => {
    if (selectedMode === "automatic") {
      const scheduledTimes = timeText
        .split(",")
        .map((t) => t.trim())
        .filter((t) => t.length > 0);
      onProceed("automatic", scheduledTimes);
    } else {
      onProceed("manual", []);
    }
  };

  return (
    <div style={{ height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div className="glass-panel fade-in" style={{ width: "90%", maxWidth: 500 }}>
        <header style={{ marginBottom: 24, textAlign: 'center' }}>
          <h2 style={{ fontSize: "2rem", margin: 0, color: "#1976d2" }}>Select Mode</h2>
          <p style={{ color: "#666" }}>How would you like to track?</p>
        </header>

        <div style={{ display: "flex", gap: "1rem", marginBottom: 24 }}>
          {["manual", "automatic"].map((m) => (
            <label 
              key={m}
              style={{ 
                flex: 1, 
                padding: 16, 
                borderRadius: 12, 
                border: selectedMode === m ? "2px solid #1976d2" : "2px solid #ddd",
                background: selectedMode === m ? "rgba(25, 118, 210, 0.1)" : "transparent",
                cursor: "pointer",
                textAlign: "center",
                textTransform: "capitalize",
                fontWeight: "bold"
              }}
            >
              <input
                type="radio"
                value={m}
                checked={selectedMode === m}
                onChange={() => setSelectedMode(m)}
                style={{ display: "none" }}
              />
              {m} Mode
            </label>
          ))}
        </div>

        {selectedMode === "automatic" && (
          <div style={{ marginBottom: 24, animation: "fadeIn 0.3s" }}>
            <label style={{ display: "block", marginBottom: 8, fontWeight: 600 }}>
              Set Times (e.g., 08:00, 12:00)
            </label>
            <input
              type="text"
              value={timeText}
              onChange={(e) => setTimeText(e.target.value)}
              placeholder="08:00, 14:00, 20:00"
              style={{ width: "100%", boxSizing: "border-box" }}
            />
          </div>
        )}

        <div style={{ textAlign: "center" }}>
          <button onClick={handleProceed} style={{ width: "100%" }}>
            Get Started
          </button>
        </div>
      </div>
    </div>
  );
}

export default ModeSelectionScreen;