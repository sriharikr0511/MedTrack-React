import React, { useEffect, useState, useRef } from "react";
// Import screens
import AddMedicineScreen from "./AddMedicineScreen";
import MedicineScheduleScreen from "./MedicineScheduleScreen";
import MedicineSummaryScreen from "./MedicineSummaryScreen";
import VitalsScreen from "./VitalsScreen"; 

// --- MANUAL MODE TIME SLOT ---
const MANUAL_REMINDER_TIMES = {
  Morning:   { hour: 9,  minute: 0 },
  Afternoon: { hour: 13, minute: 0 },
  Night:     { hour: 21, minute: 0 } 
};

function HomeScreen({ mode, scheduledTimes }) {
  const [medicines, setMedicines] = useState([]);
  const [medicineCheckState, setMedicineCheckState] = useState({});
  const [vitals, setVitals] = useState([]); 
  const [activeScreen, setActiveScreen] = useState(null); 
  
  // State for Notification
  const [notification, setNotification] = useState(null); 

  // REF TO TRACK EXECUTION (Fixes the "3 times" bug)
  const lastProcessedMinute = useRef(null);

  // --- 1. MEDICINE LOGIC ---
  useEffect(() => {
    setMedicineCheckState((prev) => {
      const updated = { ...prev };
      medicines.forEach((m) => {
        if (!updated[m.name]) updated[m.name] = {};
        m.times.forEach((t) => {
          if (updated[m.name][t] === undefined) {
            updated[m.name][t] = false;
          }
        });
      });
      return updated;
    });
  }, [medicines]);

  // --- 2. TIMER & REMINDER LOGIC ---
  useEffect(() => {
    const checkTime = () => {
      const now = new Date();
      const currentH = now.getHours();
      const currentM = now.getMinutes();
      
      // Create a unique key for the current minute (e.g., "14:30")
      const timeKey = `${currentH}:${currentM}`;

      // CRITICAL FIX: If we have already processed this minute, STOP.
      // This prevents the code from running multiple times within the same minute.
      if (lastProcessedMinute.current === timeKey) {
        return;
      }

      // Mark this minute as processed immediately
      lastProcessedMinute.current = timeKey;

      // --- LOGIC EXECUTION BELOW (Runs exactly once per minute) ---

      if (mode === "manual") {
        // --- MANUAL MODE REMINDERS ---
        Object.entries(MANUAL_REMINDER_TIMES).forEach(([period, time]) => {
          if (time.hour === currentH && time.minute === currentM) {
            triggerNotification(`⏰ It's ${period}! Time to take your medicines.`);
          }
        });

      } else if (mode === "automatic" && scheduledTimes && scheduledTimes.length > 0) {
        // --- AUTOMATIC MODE REMINDERS (1 Minute Before) ---
        scheduledTimes.forEach((t) => {
          const [schH, schM] = t.split(":").map((x) => parseInt(x, 10));
          
          // Calculate 1 minute before
          let targetH = schH;
          let targetM = schM - 1;
          if (targetM < 0) {
            targetM = 59;
            targetH = targetH - 1;
            if (targetH < 0) targetH = 23;
          }

          // Reminder Trigger
          if (targetH === currentH && targetM === currentM) {
             triggerNotification(`⏳ Upcoming Medicine: Your ${t} schedule is in 1 minute!`);
          }

          // Quantity Decrement Trigger (At the exact time)
          if (schH === currentH && schM === currentM) {
             // Logic to decrement quantity automatically
             setMedicines((prev) =>
               prev.map((med) => ({
                 ...med,
                 quantity: med.quantity > 0 ? med.quantity - 1 : 0,
               }))
             );
          }
        });
      }
    };

    // Check every second to ensure we don't miss the minute rollover
    const intervalId = setInterval(checkTime, 1000); 
    return () => clearInterval(intervalId);
  }, [mode, scheduledTimes]);


  const triggerNotification = (message) => {
    setNotification({ message, time: Date.now() });
    
    // Browser Native Notification
    if ("Notification" in window && Notification.permission === "granted") {
      new Notification("MedTrack Reminder", { body: message });
    } else if ("Notification" in window && Notification.permission !== "denied") {
      Notification.requestPermission();
    }
  };

  const closeNotification = () => setNotification(null);

  // --- HANDLERS ---
  const handleMedicineAdded = (medicine) => setMedicines((prev) => [...prev, medicine]);

  const handleMedicineDeleted = (name) => {
    setMedicines((prev) => prev.filter((m) => m.name !== name));
    setMedicineCheckState((prev) => {
      const copy = { ...prev };
      delete copy[name];
      return copy;
    });
  };

  const handleMedicineQuantityIncrement = (name, value) => {
    setMedicines((prev) =>
      prev.map((m) =>
        m.name === name ? { ...m, quantity: m.quantity + value } : m
      )
    );
  };

  const handleCheckStateChanged = (name, time, value) => {
    setMedicineCheckState((prev) => ({
      ...prev,
      [name]: { ...(prev[name] || {}), [time]: value },
    }));
  };

  const handleAddVital = (vital) => setVitals((prev) => [...prev, vital]);
  const handleDeleteVital = (id) => setVitals((prev) => prev.filter((v) => v.id !== id));

  const closeSubScreen = () => setActiveScreen(null);

  // --- UI COMPONENTS ---
  const DashboardCard = ({ title, icon, color, onClick }) => (
    <div
      onClick={onClick}
      className="glass-panel"
      style={{
        cursor: "pointer",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "2rem",
        transition: "transform 0.2s, background 0.2s",
        textAlign: "center",
        minHeight: "150px",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "scale(1.05)";
        e.currentTarget.style.background = "rgba(255, 255, 255, 0.95)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "scale(1)";
        e.currentTarget.style.background = "rgba(255, 255, 255, 0.85)";
      }}
    >
      <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>{icon}</div>
      <h3 style={{ margin: 0, color: "#333", fontSize: "1.2rem" }}>{title}</h3>
    </div>
  );

  return (
    <div style={{ height: "100%", width: "100%", position: "relative", overflowY: "auto", padding: "20px", boxSizing: "border-box" }}>
      
      {/* Header */}
      <div className="glass-panel fade-in" style={{ marginBottom: "2rem", textAlign: "center", padding: "2rem", marginTop: "2rem" }}>
        <h2 style={{ margin: 0, color: "#1976d2", fontSize: "1.5rem", fontStyle: "italic" }}>
          "Empower Your Health Journey with MedTrack!"
        </h2>
        <p style={{ marginTop: "10px", color: "#555" }}>Your Ultimate Pill Manager & Wellness Companion</p>
      </div>

      {/* Main Dashboard Grid */}
      <div 
        className="fade-in"
        style={{ 
          display: "grid", 
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", 
          gap: "20px",
          maxWidth: "1000px",
          margin: "0 auto"
        }}
      >
        <DashboardCard title="Add Medicine" icon="💊" onClick={() => setActiveScreen('add')} />
        <DashboardCard title="My Schedule" icon="📅" onClick={() => setActiveScreen('schedule')} />
        <DashboardCard title="Availability" icon="📊" onClick={() => setActiveScreen('summary')} />
        <DashboardCard title="Vitals Tracker" icon="❤️" onClick={() => setActiveScreen('vitals')} />
      </div>

      {/* Info Button */}
      <button
        onClick={() => setActiveScreen('about')}
        style={{
          position: "fixed",
          right: 20,
          bottom: 20,
          width: 50,
          height: 50,
          borderRadius: "50%",
          fontSize: "1.5rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 4px 15px rgba(0,0,0,0.3)",
          zIndex: 10
        }}
      >
        ℹ️
      </button>

      {/* --- NOTIFICATION POPUP --- */}
      {notification && (
        <div 
            className="fade-in"
            style={{
                position: "fixed",
                top: 20,
                left: "50%",
                transform: "translateX(-50%)",
                background: "rgba(255, 255, 255, 0.95)",
                borderLeft: "5px solid #ff9800",
                padding: "20px",
                borderRadius: "8px",
                boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
                zIndex: 1000,
                minWidth: "300px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between"
            }}
        >
            <div>
                <strong style={{ display: "block", fontSize: "1.1rem", marginBottom: "5px", color: "#e65100" }}>Reminder Alert</strong>
                <span style={{ fontSize: "1rem", color: "#333" }}>{notification.message}</span>
            </div>
            <button 
                onClick={closeNotification}
                style={{
                    background: "transparent",
                    color: "#999",
                    border: "1px solid #ddd",
                    borderRadius: "50%",
                    width: 30,
                    height: 30,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                    marginLeft: "20px",
                    boxShadow: "none"
                }}
            >
                ✕
            </button>
        </div>
      )}

      {/* --- SCREENS --- */}
      {activeScreen === 'add' && (
        <AddMedicineScreen
          medicines={medicines}
          onMedicineDeleted={handleMedicineDeleted}
          onClose={closeSubScreen}
          onMedicineAdded={handleMedicineAdded}
        />
      )}

      {activeScreen === 'schedule' && (
        <MedicineScheduleScreen
          medicines={medicines}
          medicineCheckState={medicineCheckState}
          onCheckStateChanged={handleCheckStateChanged}
          onMedicineQuantityIncrement={(name) => handleMedicineQuantityIncrement(name, 1)}
          onMedicineQuantityDecrement={(name) => handleMedicineQuantityIncrement(name, -1)}
          onClose={closeSubScreen}
        />
      )}

      {activeScreen === 'summary' && (
        <MedicineSummaryScreen
          medicines={medicines}
          onMedicineQuantityIncrement={handleMedicineQuantityIncrement}
          onClose={closeSubScreen}
        />
      )}

      {activeScreen === 'vitals' && (
        <VitalsScreen
            vitals={vitals}
            onAddVital={handleAddVital}
            onDeleteVital={handleDeleteVital}
            onClose={closeSubScreen}
        />
      )}

      {activeScreen === 'about' && (
        <div className="drawer-overlay" style={{ position: "fixed", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", zIndex: 100 }}>
          <div className="glass-panel fade-in" style={{ maxWidth: 500, width: "90%" }}>
            <h3 style={{ color: "#1976d2" }}>About MedTrack</h3>
            <p style={{ lineHeight: 1.6, color: "#333" }}>
              MedTrack is an application designed to help you manage and track your medication schedule. 
              It offers automatic and manual modes to remind you to take your medicines on time, 
              lets you manage multiple medicines and quantities, and provides a summary screen 
              so you can view all your medicines at a glance.
            </p>
            <button onClick={closeSubScreen} style={{ width: "100%", marginTop: 10 }}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default HomeScreen;