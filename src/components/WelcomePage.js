import React, { useEffect } from "react";

function WelcomePage({ onFinish }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onFinish();
    }, 7000);
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div
      className="fade-in"
      style={{
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        color: "white",
        textAlign: "center",
      }}
    >
      <h1 style={{ fontSize: "4rem", marginBottom: "1rem", textShadow: "0 4px 10px rgba(0,0,0,0.2)" }}>
        MedTrack
      </h1>
      <p style={{ fontSize: "1.5rem", fontWeight: 300 }}>
        Your personal health companion
      </p>
      {/* Optional Loading Spinner */}
      <div style={{ marginTop: 20, width: 40, height: 40, border: "4px solid white", borderTop: "4px solid transparent", borderRadius: "50%", animation: "spin 1s linear infinite" }}>
        <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
      </div>
    </div>
  );
}

export default WelcomePage;