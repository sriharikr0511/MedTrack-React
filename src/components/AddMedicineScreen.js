import React, { useState } from "react";

function AddMedicineScreen({ medicines, onMedicineDeleted, onClose, onMedicineAdded }) {
  const [medicineName, setMedicineName] = useState("");
  const [timeSelection, setTimeSelection] = useState({ Morning: false, Afternoon: false, Night: false });
  const [quantity, setQuantity] = useState("");

  const toggleTime = (key) => setTimeSelection((prev) => ({ ...prev, [key]: !prev[key] }));

  const handleSave = () => {
    if (!medicineName || !quantity) return;
    const selectedTimes = Object.entries(timeSelection).filter(([, v]) => v).map(([k]) => k);
    onMedicineAdded({ name: medicineName, times: selectedTimes, quantity: parseInt(quantity, 10) || 0 });
    onClose();
  };

  return (
    <div className="drawer-overlay" style={{ position: "fixed", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", zIndex: 60 }}>
      <div className="glass-panel fade-in" style={{ width: "90%", maxWidth: 600, maxHeight: "90vh", overflow: "auto" }}>
        
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <h2 style={{ margin: 0, color: "#1976d2" }}>Add Medicine</h2>
          <button onClick={onClose} style={{ background: "transparent", color: "#666", padding: 5, fontSize: "1.5rem", boxShadow: "none" }}>&times;</button>
        </div>

        <div style={{ marginBottom: 15 }}>
          <label style={{display: "block", marginBottom: 5, fontWeight: "bold"}}>Medicine Name</label>
          <input type="text" value={medicineName} onChange={(e) => setMedicineName(e.target.value)} style={{ width: "100%", boxSizing: "border-box" }} />
        </div>

        <div style={{ marginBottom: 15 }}>
          <label style={{display: "block", marginBottom: 5, fontWeight: "bold"}}>Times</label>
          <div style={{ display: "flex", gap: 10 }}>
            {Object.keys(timeSelection).map((key) => (
              <label key={key} style={{ padding: "8px 12px", border: "1px solid #ddd", borderRadius: 20, background: timeSelection[key] ? "#e3f2fd" : "white", cursor: "pointer" }}>
                <input type="checkbox" checked={timeSelection[key]} onChange={() => toggleTime(key)} style={{ marginRight: 5 }} />
                {key}
              </label>
            ))}
          </div>
        </div>

        <div style={{ marginBottom: 20 }}>
          <label style={{display: "block", marginBottom: 5, fontWeight: "bold"}}>Quantity</label>
          <input type="number" value={quantity} onChange={(e) => setQuantity(e.target.value)} style={{ width: "100%", boxSizing: "border-box" }} />
        </div>

        <button onClick={handleSave} style={{ width: "100%", marginBottom: 20 }}>Save Medicine</button>

        <h3 style={{ borderBottom: "1px solid #ccc", paddingBottom: 5 }}>Existing Medicines</h3>
        <ul style={{ listStyle: "none", padding: 0 }}>
          {medicines.map((m) => (
            <li key={m.name} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid #eee" }}>
              <span><strong>{m.name}</strong> ({m.times.join(", ")})</span>
              <button onClick={() => { if(window.confirm("Delete?")) onMedicineDeleted(m.name); }} style={{ background: "#ff5252", fontSize: "0.8rem", padding: "5px 10px" }}>Delete</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default AddMedicineScreen;