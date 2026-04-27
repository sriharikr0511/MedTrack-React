import React, { useState } from "react";
import AddMedicineScreen from "./AddMedicineScreen";
import MedicineScheduleScreen from "./MedicineScheduleScreen";
import MedicineSummaryScreen from "./MedicineSummaryScreen";

function AppDrawer({
  medicines,
  medicineCheckState,
  onMedicineAdded,
  onMedicineDeleted,
  onMedicineQuantityIncrement,
  onCheckStateChanged,
}) {
  const [open, setOpen] = useState(false);
  const [drawerScreen, setDrawerScreen] = useState(null);

  const closeSubScreen = () => setDrawerScreen(null);

  const menuItems = [
    { label: "Add Medicine", id: "add" },
    { label: "Medicine Schedule", id: "schedule" },
    { label: "Medicine Availability", id: "summary" },
  ];

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        style={{ position: "absolute", top: 20, left: 20, zIndex: 50, borderRadius: "50%", width: 50, height: 50, padding: 0 }}
      >
        ☰
      </button>

      {/* Drawer Sidebar */}
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: 280,
          height: "100%",
          background: "rgba(255, 255, 255, 0.95)",
          backdropFilter: "blur(10px)",
          boxShadow: "4px 0 15px rgba(0,0,0,0.1)",
          zIndex: 40,
          transform: open ? "translateX(0)" : "translateX(-100%)",
          transition: "transform 0.3s ease-in-out",
        }}
      >
        <div style={{ background: "linear-gradient(to right, #4facfe, #00f2fe)", padding: "40px 20px 20px", color: "white" }}>
          <h2 style={{ margin: 0 }}>MedTrack</h2>
          <p style={{ margin: "5px 0 0", opacity: 0.8 }}>Menu</p>
        </div>
        
        <div style={{ padding: 20 }}>
          {menuItems.map((item) => (
            <div
              key={item.id}
              onClick={() => {
                setDrawerScreen(item.id);
                setOpen(false);
              }}
              style={{
                padding: "15px 10px",
                cursor: "pointer",
                borderBottom: "1px solid #eee",
                fontSize: "1.1rem",
                transition: "background 0.2s",
                borderRadius: 8
              }}
              onMouseEnter={(e) => e.target.style.background = "#f0f4f8"}
              onMouseLeave={(e) => e.target.style.background = "transparent"}
            >
              {item.label}
            </div>
          ))}
        </div>
        
        {/* Click outside to close */}
        {open && (
            <div 
                onClick={() => setOpen(false)}
                style={{ position: "fixed", top: 0, left: 280, width: "100vw", height: "100vh" }} 
            />
        )}
      </div>

      {drawerScreen === "add" && (
        <AddMedicineScreen
          medicines={medicines}
          onMedicineDeleted={onMedicineDeleted}
          onClose={closeSubScreen}
          onMedicineAdded={onMedicineAdded}
        />
      )}

      {drawerScreen === "schedule" && (
        <MedicineScheduleScreen
          medicines={medicines}
          medicineCheckState={medicineCheckState}
          onCheckStateChanged={onCheckStateChanged}
          onMedicineQuantityIncrement={(name) => onMedicineQuantityIncrement(name, 1)}
          onClose={closeSubScreen}
        />
      )}

      {drawerScreen === "summary" && (
        <MedicineSummaryScreen
          medicines={medicines}
          onMedicineQuantityIncrement={onMedicineQuantityIncrement}
          onClose={closeSubScreen}
        />
      )}
    </>
  );
}

export default AppDrawer;