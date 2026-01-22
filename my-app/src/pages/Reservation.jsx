

import React, { useState, useEffect } from "react";

function Reservation() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [seats, setSeats] = useState(1);
  const [reservations, setReservations] = useState([]);
  const [showSuccess, setShowSuccess] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const API_URL = "http://localhost:5000/api/reservations";

  // Load all reservations from MongoDB
  useEffect(() => {
    fetchReservations();
  }, []);

  const fetchReservations = async () => {
    try {
      setLoading(true);
      const response = await fetch(API_URL);
      const data = await response.json();
      
      if (data.success) {
        setReservations(data.data);
      }
    } catch (err) {
      // Silently handle error - no red message shown
      setReservations([]);
      console.log("Backend not connected");
    } finally {
      setLoading(false);
    }
  };

  const handleReservation = async () => {
    if (!name || !email || !date || !time) {
      alert("Please fill in all fields");
      return;
    }
    
    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          date,
          time,
          seats: parseInt(seats)
        })
      });
      
      const data = await response.json();
      
      if (data.success) {
        // Refresh reservations list
        fetchReservations();
        
        // Show success message
        setShowSuccess(true);
        
        // Reset form
        setName("");
        setEmail("");
        setDate("");
        setTime("");
        setSeats(1);
        
        setTimeout(() => {
          setShowSuccess(false);
        }, 3000);
      }
    } catch (err) {
      alert("Error saving reservation. Server chal raha hai?");
      console.error("Save error:", err);
    }
  };

  const deleteReservation = async (id) => {
    if (window.confirm("Are you sure you want to delete this reservation?")) {
      try {
        const response = await fetch(`${API_URL}/${id}`, {
          method: "DELETE"
        });
        
        const data = await response.json();
        
        if (data.success) {
          fetchReservations();
        }
      } catch (err) {
        alert("Error deleting reservation");
        console.error("Delete error:", err);
      }
    }
  };

  return (
    <div
      style={{
        width: "100vw",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(to right, #74ebd5, #ACB6E5)",
        fontFamily: "Arial, sans-serif",
        padding: "20px",
      }}
    >
      {/* Success Message */}
      {showSuccess && (
        <div
          style={{
            position: "fixed",
            top: "20px",
            backgroundColor: "#4CAF50",
            color: "white",
            padding: "15px 30px",
            borderRadius: "8px",
            boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
            fontSize: "1.1rem",
            fontWeight: "bold",
            zIndex: 1000,
          }}
        >
          ✓ Reservation Saved Successfully! 🎉
        </div>
      )}



      <div
        style={{
          background: "rgb(255, 182, 193)",
          padding: "30px",
          borderRadius: "12px",
          width: "100%",
          maxWidth: "400px",
          boxShadow: "0 8px 16px rgba(0,0,0,0.2)",
          marginBottom: "30px"
        }}
      >
        <h1 style={{ textAlign: "center", marginBottom: "25px", color: "#333" }}>
          airline Reservation
        </h1>

        <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold", color: "#333" }}>Name:</label>
        <input
          type="text"
          value={name}
          placeholder="Enter your full name"
          onChange={(e) => setName(e.target.value)}
          style={{
            padding: "10px",
            width: "100%",
            marginBottom: "15px",
            fontSize: "1rem",
            borderRadius: "6px",
            border: "1px solid #ccc",
            boxSizing: "border-box"
          }}
        />

        <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold", color: "#333" }}>Email:</label>
        <input
          type="email"
          value={email}
          placeholder="Enter your email"
          onChange={(e) => setEmail(e.target.value)}
          style={{
            padding: "10px",
            width: "100%",
            marginBottom: "15px",
            fontSize: "1rem",
            borderRadius: "6px",
            border: "1px solid #ccc",
            boxSizing: "border-box"
          }}
        />

        <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold", color: "#333" }}>Date:</label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          style={{
            padding: "10px",
            width: "100%",
            marginBottom: "15px",
            fontSize: "1rem",
            borderRadius: "6px",
            border: "1px solid #ccc",
            boxSizing: "border-box"
          }}
        />

        <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold", color: "#333" }}>Time:</label>
        <input
          type="time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
          style={{
            padding: "10px",
            width: "100%",
            marginBottom: "15px",
            fontSize: "1rem",
            borderRadius: "6px",
            border: "1px solid #ccc",
            boxSizing: "border-box"
          }}
        />

        <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold", color: "#333" }}>Number of Seats:</label>
        <input
          type="number"
          min="1"
          value={seats}
          onChange={(e) => setSeats(e.target.value)}
          style={{
            padding: "10px",
            width: "100%",
            marginBottom: "20px",
            fontSize: "1rem",
            borderRadius: "6px",
            border: "1px solid #ccc",
            boxSizing: "border-box"
          }}
        />

        <button
          onClick={handleReservation}
          style={{
            padding: "12px",
            width: "100%",
            fontSize: "1.1rem",
            borderRadius: "8px",
            border: "none",
            cursor: "pointer",
            backgroundColor: "#4CAF50",
            color: "white",
            fontWeight: "bold",
            transition: "background-color 0.3s"
          }}
          onMouseEnter={(e) => e.target.style.backgroundColor = "#45a049"}
          onMouseLeave={(e) => e.target.style.backgroundColor = "#4CAF50"}
        >
          Reserve Now
        </button>
      </div>

      {/* Reservations from MongoDB */}
      <div
        style={{
          width: "100%",
          maxWidth: "800px",
          backgroundColor: "white",
          padding: "20px",
          borderRadius: "12px",
          boxShadow: "0 8px 16px rgba(0,0,0,0.2)"
        }}
      >
        <h2 style={{ textAlign: "center", marginBottom: "20px", color: "#333" }}>
          All Reservations ({reservations.length})
        </h2>
        
        {loading ? (
          <p style={{ textAlign: "center", color: "#666" }}>Loading from MongoDB...</p>
        ) : reservations.length === 0 ? (
          <div style={{ textAlign: "center", padding: "20px" }}>
            <p style={{ color: "#666", fontSize: "1rem" }}>
              No reservations yet. Make your first booking! 
            </p>
          </div>
        ) : (
          reservations.map((reservation) => (
            <div
              key={reservation._id}
              style={{
                backgroundColor: "#f9f9f9",
                padding: "15px",
                marginBottom: "15px",
                borderRadius: "8px",
                borderLeft: "4px solid #4CAF50",
                position: "relative"
              }}
            >
              <p style={{ margin: "5px 0", color: "#333" }}><strong>Name:</strong> {reservation.name}</p>
              <p style={{ margin: "5px 0", color: "#333" }}><strong>Email:</strong> {reservation.email}</p>
              <p style={{ margin: "5px 0", color: "#333" }}><strong>Date:</strong> {reservation.date}</p>
              <p style={{ margin: "5px 0", color: "#333" }}><strong>Time:</strong> {reservation.time}</p>
              <p style={{ margin: "5px 0", color: "#333" }}><strong>Seats:</strong> {reservation.guests || reservation.seats}</p>
              <p style={{ margin: "5px 0", color: "#999", fontSize: "0.9rem" }}>
                <em>MongoDB ID: {reservation._id}</em>
              </p>
              <p style={{ margin: "5px 0", color: "#999", fontSize: "0.9rem" }}>
                <em>Created: {new Date(reservation.createdAt).toLocaleString()}</em>
              </p>
              <button
                onClick={() => deleteReservation(reservation._id)}
                style={{
                  position: "absolute",
                  top: "10px",
                  right: "10px",
                  backgroundColor: "#f44336",
                  color: "white",
                  border: "none",
                  padding: "5px 12px",
                  borderRadius: "4px",
                  cursor: "pointer",
                  fontSize: "0.9rem"
                }}
                onMouseEnter={(e) => e.target.style.backgroundColor = "#d32f2f"}
                onMouseLeave={(e) => e.target.style.backgroundColor = "#f44336"}
              >
                🗑️ Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Reservation;






















