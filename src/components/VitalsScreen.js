import React, { useState } from "react";

function VitalsScreen({ vitals, onAddVital, onDeleteVital, onClose }) {
  const [type, setType] = useState("Blood Pressure");
  const [value, setValue] = useState("");
  // Get today's date in YYYY-MM-DD format
  const today = new Date().toISOString().split("T")[0];
  const [date, setDate] = useState(today);

  const handleSave = () => {
    if (!value || !date) return;
    onAddVital({ id: Date.now(), type, value, date });
    setValue("");
  };

  const vitalTypes = ["Blood Pressure", "Sugar Level", "Heart Rate", "Weight", "Temperature"];

  return (
    <div
      className="drawer-overlay"
      style={{
        position: "fixed",
        inset: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 60,
      }}
    >
      <div
        className="glass-panel fade-in"
        style={{
          width: "90%",
          maxWidth: 600,
          maxHeight: "90vh",
          overflowY: "auto",
          padding: "2rem",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
            <h2 style={{ margin: 0, color: "#d32f2f" }}>Health Vitals</h2>
            <button onClick={onClose} style={{ background: "transparent", color: "#666", padding: 0, width: 30, height: 30, fontSize: "1.5rem", boxShadow: "none", display: "flex", alignItems: "center", justifyContent: "center" }}>
                &times;
            </button>
        </div>

        {/* Input Section */}
        <div style={{ background: "rgba(255,255,255,0.5)", padding: "1.5rem", borderRadius: "15px", marginBottom: "1.5rem" }}>
            <div style={{ marginBottom: "1rem" }}>
                <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: "bold" }}>Vital Type</label>
                <select 
                    value={type} 
                    onChange={(e) => setType(e.target.value)}
                    style={{ 
                        width: "100%", 
                        padding: "10px", 
                        borderRadius: "10px", 
                        border: "1px solid #ccc",
                        background: "white",
                        fontSize: "1rem"
                    }}
                >
                    {vitalTypes.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
            </div>

            <div style={{ display: "flex", gap: "10px", marginBottom: "1rem" }}>
                <div style={{ flex: 1 }}>
                    <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: "bold" }}>Value (e.g., 120/80)</label>
                    <input 
                        type="text" 
                        value={value} 
                        onChange={(e) => setValue(e.target.value)}
                        placeholder="Enter value"
                        style={{ width: "100%", boxSizing: "border-box" }}
                    />
                </div>
                <div style={{ flex: 1 }}>
                    <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: "bold" }}>Date</label>
                    <input 
                        type="date" 
                        value={date} 
                        max={today} // This restricts future dates
                        onChange={(e) => setDate(e.target.value)}
                        style={{ width: "100%", boxSizing: "border-box" }}
                    />
                </div>
            </div>

            <button onClick={handleSave} style={{ width: "100%", background: "linear-gradient(to right, #d32f2f, #f44336)" }}>
                Log Vital
            </button>
        </div>

        {/* List Section */}
        <h3 style={{ color: "#555" }}>Recent Logs</h3>
        {vitals.length === 0 ? (
            <p style={{ fontStyle: "italic", color: "#888", textAlign: "center" }}>No logs yet. Track your health today!</p>
        ) : (
            <ul style={{ listStyle: "none", padding: 0 }}>
                {vitals.slice().reverse().map((v) => (
                    <li 
                        key={v.id} 
                        className="fade-in"
                        style={{ 
                            background: "rgba(255,255,255,0.8)", 
                            marginBottom: "10px", 
                            padding: "15px", 
                            borderRadius: "12px",
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            boxShadow: "0 2px 5px rgba(0,0,0,0.05)"
                        }}
                    >
                        <div>
                            <div style={{ fontWeight: "bold", color: "#d32f2f" }}>{v.type}</div>
                            <div style={{ fontSize: "1.1rem" }}>{v.value}</div>
                            <div style={{ fontSize: "0.85rem", color: "#777" }}>{v.date}</div>
                        </div>
                        <button 
                            onClick={() => onDeleteVital(v.id)}
                            style={{ background: "#ffcdd2", color: "#c62828", padding: "5px 10px", fontSize: "0.8rem", borderRadius: "8px", boxShadow: "none" }}
                        >
                            Delete
                        </button>
                    </li>
                ))}
            </ul>
        )}
      </div>
    </div>
  );
}

export default VitalsScreen;