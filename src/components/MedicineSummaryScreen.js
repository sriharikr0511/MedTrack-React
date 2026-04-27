import React, { useState } from "react";

function MedicineSummaryScreen({ medicines, onMedicineQuantityIncrement, onClose }) {
  // 1. Use an object to store input values for each medicine, keyed by name
  const [incrementInputs, setIncrementInputs] = useState({});

  // Handler for input change, updates the state for a specific medicine name
  const handleInputChange = (name, value) => {
    setIncrementInputs(prev => ({
      ...prev,
      [name]: value // Store the value for the specific medicine 'name'
    }));
  };

  // Handler for the "Add" button
  const handleIncrement = (name) => {
    // Get the value specific to this medicine, default to "" if not found
    const inputValue = incrementInputs[name] || "";
    // Parse the input value
    const value = parseInt(inputValue, 10) || 0;

    if (value > 0) {
      onMedicineQuantityIncrement(name, value);
    }

    // Clear the input only for the specific medicine after submission
    setIncrementInputs(prev => ({
      ...prev,
      [name]: ""
    }));
  };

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
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
            <h2 style={{ margin: 0, color: "#1976d2" }}>Medicine Summary</h2>
            <button onClick={onClose} style={{ background: "transparent", color: "#666", padding: 0, width: 30, height: 30, fontSize: "1.5rem", boxShadow: "none", display: "flex", alignItems: "center", justifyContent: "center" }}>
                &times;
            </button>
        </div>

        <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
          {medicines.length === 0 ? (
             <li style={{ textAlign: "center", color: "#777", padding: "20px" }}>No medicines added yet.</li> 
          ) : (
            medicines.map((m) => (
                <li
                key={m.name}
                style={{
                    marginBottom: "1rem",
                    background: "rgba(255,255,255,0.6)",
                    borderRadius: "12px",
                    padding: "1rem",
                    border: "1px solid rgba(255,255,255,0.5)",
                    display: "flex",
                    flexDirection: "column",
                    gap: "8px"
                }}
                >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <strong style={{ fontSize: "1.1rem" }}>{m.name}</strong>
                    <span
                        style={{
                            background: m.quantity < 5 ? "#ffebee" : "#e8f5e9",
                            color: m.quantity < 5 ? "#c62828" : "#2e7d32",
                            padding: "4px 10px",
                            borderRadius: "15px",
                            fontSize: "0.9rem",
                            fontWeight: "bold"
                        }}
                    >
                        Rem: {m.quantity}
                    </span>
                </div>
                
                <div style={{ display: "flex", alignItems: "center", marginTop: "8px" }}>
                    <input
                        type="number"
                        // 2. Bind value to the specific entry in incrementInputs state
                        value={incrementInputs[m.name] || ""}
                        // 3. Call the new handler with the medicine name and new value
                        onChange={(e) => handleInputChange(m.name, e.target.value)}
                        placeholder="Add Qty"
                        style={{ 
                            flex: 1, 
                            marginRight: "10px", 
                            padding: "8px", 
                            width: "auto" 
                        }}
                    />
                    <button 
                        // 4. Call the new handler
                        onClick={() => handleIncrement(m.name)}
                        style={{ padding: "8px 16px", fontSize: "0.9rem" }}
                    >
                        Add
                    </button>
                </div>
                </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
}

export default MedicineSummaryScreen;