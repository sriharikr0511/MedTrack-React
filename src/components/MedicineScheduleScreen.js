import React from "react";

function MedicineScheduleScreen({
  medicines,
  medicineCheckState,
  onCheckStateChanged,
  onMedicineQuantityIncrement,
  onMedicineQuantityDecrement, // NEW PROP
  onClose,
}) {
  const handleUncheck = (name, time) => {
    const confirmed = window.confirm("Was this checked by mistake? Click OK to restore quantity.");
    if (confirmed) {
      onCheckStateChanged(name, time, false);
      onMedicineQuantityIncrement(name); // Revert quantity (increase)
    } else {
      onCheckStateChanged(name, time, false); // Just uncheck without changing quantity
    }
  };

  const handleUncheckAll = () => {
    if(!window.confirm("Uncheck all? This will NOT restore quantities automatically.")) return;
    
    Object.entries(medicineCheckState).forEach(([name, times]) => {
      Object.keys(times).forEach((time) => {
        onCheckStateChanged(name, time, false);
      });
    });
  };

  const timesOrder = ["Morning", "Afternoon", "Night"];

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
          maxWidth: 700,
          maxHeight: "90vh",
          overflowY: "auto",
          padding: "2rem",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
          <h2 style={{ margin: 0, color: "#1976d2" }}>Medicine Schedule</h2>
          <button onClick={onClose} style={{ background: "transparent", color: "#666", padding: 0, width: 30, height: 30, fontSize: "1.5rem", boxShadow: "none", display: "flex", alignItems: "center", justifyContent: "center" }}>
            &times;
          </button>
        </div>

        <div style={{ marginBottom: "1.5rem" }}>
            <button 
                onClick={handleUncheckAll} 
                style={{ 
                    background: "#ff9800",
                    fontSize: "0.9rem",
                    padding: "8px 16px"
                }}
            >
                Uncheck All
            </button>
        </div>

        {timesOrder.map((time) => (
          <div key={time} style={{ marginBottom: "1rem" }}>
            <details
              open={true} // Keep open by default for better UX
              style={{
                background: "rgba(255, 255, 255, 0.5)",
                borderRadius: "10px",
                padding: "10px",
                border: "1px solid rgba(255,255,255,0.6)"
              }}
            >
              <summary
                style={{
                  fontWeight: "bold",
                  cursor: "pointer",
                  fontSize: "1.1rem",
                  color: "#333",
                  outline: "none",
                }}
              >
                {time}
              </summary>
              
              <div style={{ marginTop: "10px", paddingLeft: "10px" }}>
                {medicines
                  .filter((m) => m.times.includes(time))
                  .map((m) => {
                    const checked = (medicineCheckState[m.name] || {})[time] || false;
                    return (
                      <label
                        key={m.name}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          marginBottom: "8px",
                          cursor: "pointer",
                          fontSize: "1rem",
                        }}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={(e) => {
                            const value = e.target.checked;
                            if (!value) {
                              // User is UNCHECKING
                              handleUncheck(m.name, time);
                            } else {
                              // User is CHECKING (Taking medicine)
                              onCheckStateChanged(m.name, time, true);
                              onMedicineQuantityDecrement(m.name); // Reduce quantity
                            }
                          }}
                          style={{
                            width: "18px",
                            height: "18px",
                            marginRight: "10px",
                            cursor: "pointer",
                          }}
                        />
                        <span style={{ textDecoration: checked ? "line-through" : "none", color: checked ? "#888" : "inherit" }}>
                            {m.name}
                        </span>
                      </label>
                    );
                  })}
                  
                  {medicines.filter((m) => m.times.includes(time)).length === 0 && (
                      <div style={{ fontStyle: "italic", color: "#888", fontSize: "0.9rem" }}>No medicines for this time.</div>
                  )}
              </div>
            </details>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MedicineScheduleScreen;