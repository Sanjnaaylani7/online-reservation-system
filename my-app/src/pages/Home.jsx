
import React from "react";
import { useNavigate } from "react-router-dom";
import Chatbot from "../components/Chatbot";
import piaImage from "./pia.jpg"; 


function Home() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        textAlign: "center",
        background: "linear-gradient(to right, #74ebd5, #ACB6E5)",
        minHeight: "100vh",
        fontFamily: "Arial, sans-serif",
        margin: 0,
        padding: 0,
        overflowX: "hidden"
      }}
    >
      {/* 1. Full Width Banner (60% Height) */}
      <div style={{ width: "100%", height: "60vh", overflow: "hidden" }}>
        <img 
          src={piaImage} 
          alt="PIA Banner" 
          style={{ 
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block",
          }} 
        />
      </div>

      {/* 2. Content Section (Image ke niche wala hissa) */}
      <div style={{ padding: "50px 20px" }}>
        <h1 style={{ fontSize: "2.8rem", marginBottom: "15px", color: "#333" }}>
          Welcome to Online Reservation!
        </h1>

        <p style={{ fontSize: "1.2rem", marginBottom: "40px", color: "#444" }}>
          Book your seats, flights, or appointments easily and quickly.
        </p>

        {/* 3. Navigation Buttons */}
        <div>
          <button
            style={{
              padding: "15px 35px",
              margin: "10px",
              fontSize: "1.1rem",
              borderRadius: "8px",
              border: "none",
              cursor: "pointer",
              backgroundColor: "#4CAF50",
              color: "white",
              fontWeight: "bold",
              boxShadow: "0 4px 15px rgba(0,0,0,0.2)"
            }}
            onClick={() => navigate("/login")}
          >
            Login
          </button>

          <button
            style={{
              padding: "15px 35px",
              margin: "10px",
              fontSize: "1.1rem",
              borderRadius: "8px",
              border: "none",
              cursor: "pointer",
              backgroundColor: "#2196F3",
              color: "white",
              fontWeight: "bold",
              boxShadow: "0 4px 15px rgba(0,0,0,0.2)"
            }}
            onClick={() => navigate("/reservation")}
          >
            Make a Reservation
          </button>
        </div>
      </div>

      {/* OUR SERVICES Section */}
      <div style={{
        backgroundColor: "#f5f5f0",
        padding: "60px 20px",
        fontFamily: "Arial, sans-serif"
      }}>
        <div style={{ maxWidth: "1400px", margin: "0 auto" }}>
          <h2 style={{
            fontSize: "2.5rem",
            fontWeight: "bold",
            color: "#0a6b4a",
            marginBottom: "50px",
            textAlign: "left",
            letterSpacing: "1px"
          }}>
            OUR SERVICES
          </h2>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "30px"
          }}>
            {/* Service 1: Pre-book Meal */}
            <div style={{
              backgroundColor: "white",
              borderRadius: "15px",
              overflow: "hidden",
              boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
              transition: "transform 0.3s ease",
              cursor: "pointer"
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-10px)"}
            onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(0)"}
            >
              <div style={{ width: "100%", height: "250px", overflow: "hidden" }}>
                <img 
                  src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=300&fit=crop"
                  alt="Pre-book Meal"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
              <div style={{ padding: "25px" }}>
                <h3 style={{ fontSize: "1.4rem", fontWeight: "bold", color: "#0a6b4a", marginBottom: "15px" }}>
                  Pre-book Meal
                </h3>
                <p style={{ fontSize: "0.95rem", color: "#333", lineHeight: "1.6", margin: 0 }}>
                  Indulge in anticipation with our Pre-booked Meals – a culinary journey designed to elevate your dining experience, ensuring a delightful feast awaits you at your destination.
                </p>
              </div>
            </div>

            {/* Service 2: Seat Selection */}
            <div style={{
              backgroundColor: "white",
              borderRadius: "15px",
              overflow: "hidden",
              boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
              transition: "transform 0.3s ease",
              cursor: "pointer"
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-10px)"}
            onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(0)"}
            >
              <div style={{ width: "100%", height: "250px", overflow: "hidden" }}>
                <img 
                  src="https://images.unsplash.com/photo-1556388158-158ea5ccacbd?w=400&h=300&fit=crop"
                  alt="Seat Selection"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
              <div style={{ padding: "25px" }}>
                <h3 style={{ fontSize: "1.4rem", fontWeight: "bold", color: "#0a6b4a", marginBottom: "15px" }}>
                  Seat Selection
                </h3>
                <p style={{ fontSize: "0.95rem", color: "#333", lineHeight: "1.6", margin: 0 }}>
                  Tailor your travel experience with our Seat Selection feature, where comfort meets choice. Choose your preferred seat and embark on a journey personalized just for you.
                </p>
              </div>
            </div>

            {/* Service 3: Pre-book Baggage */}
            <div style={{
              backgroundColor: "white",
              borderRadius: "15px",
              overflow: "hidden",
              boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
              transition: "transform 0.3s ease",
              cursor: "pointer"
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-10px)"}
            onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(0)"}
            >
              <div style={{ width: "100%", height: "250px", overflow: "hidden" }}>
                <img 
                  src="https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?w=400&h=300&fit=crop"
                  alt="Pre-book Baggage"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
              <div style={{ padding: "25px" }}>
                <h3 style={{ fontSize: "1.4rem", fontWeight: "bold", color: "#0a6b4a", marginBottom: "15px" }}>
                  Pre-book Baggage
                </h3>
                <p style={{ fontSize: "0.95rem", color: "#333", lineHeight: "1.6", margin: 0 }}>
                  Simplify your travel with ease and foresight by opting for our Pre-book Baggage service. Secure your peace of mind by reserving your luggage space in advance, ensuring a seamless journey from check-in to arrival.
                </p>
              </div>
            </div>

            {/* Service 4: Special Assistance */}
            <div style={{
              backgroundColor: "white",
              borderRadius: "15px",
              overflow: "hidden",
              boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
              transition: "transform 0.3s ease",
              cursor: "pointer"
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-10px)"}
            onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(0)"}
            >
              <div style={{ width: "100%", height: "250px", overflow: "hidden" }}>
                <img
                  src="/services4.png"
                  alt="Special Assistance"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
              <div style={{ padding: "25px" }}>
                <h3 style={{ fontSize: "1.4rem", fontWeight: "bold", color: "#0a6b4a", marginBottom: "15px" }}>
                  Special Assistance
                </h3>
                <p style={{ fontSize: "0.95rem", color: "#333", lineHeight: "1.6", margin: 0 }}>
                  Elevate your journey with our Special Assistance services, including personalized wheelchair support. Ensuring a smooth and accessible travel experience, we prioritize your comfort and convenience every step of the way.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* BEST OFFERS Section */}
      <div style={{
        backgroundColor: "white",
        padding: "60px 20px",
        fontFamily: "Arial, sans-serif"
      }}>
        <div style={{ maxWidth: "1400px", margin: "0 auto" }}>
          <h2 style={{
            fontSize: "2.5rem",
            fontWeight: "bold",
            color: "#0a6b4a",
            marginBottom: "50px",
            textAlign: "left",
            letterSpacing: "1px"
          }}>
            BEST OFFERS
          </h2>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "25px"
          }}>
            {/* Offer 1: Lahore to Skardu */}
            <div style={{
              position: "relative",
              borderRadius: "12px",
              overflow: "hidden",
              boxShadow: "0 4px 15px rgba(0,0,0,0.15)",
              height: "400px",
              cursor: "pointer",
              transition: "transform 0.3s ease"
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.03)"}
            onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}
            >
              <img 
                src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=800&fit=crop"
                alt="Lahore to Skardu"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
              <div style={{
                position: "absolute",
                bottom: "20px",
                left: "20px",
                backgroundColor: "rgba(139, 117, 34, 0.95)",
                padding: "15px 20px",
                borderRadius: "8px",
                color: "white"
              }}>
                <div style={{ fontSize: "1.2rem", fontWeight: "bold" }}>Lahore</div>
                <div style={{ fontSize: "1rem" }}>Skardu</div>
                <div style={{ fontSize: "0.9rem", marginTop: "5px" }}>PKR...</div>
              </div>
            </div>

            {/* Offer 2: Islamabad to Toronto */}
            <div style={{
              position: "relative",
              borderRadius: "12px",
              overflow: "hidden",
              boxShadow: "0 4px 15px rgba(0,0,0,0.15)",
              height: "400px",
              cursor: "pointer",
              transition: "transform 0.3s ease"
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.03)"}
            onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}
            >
              <img 
                src="https://images.unsplash.com/photo-1517090504586-fde19ea6066f?w=600&h=800&fit=crop"
                alt="Islamabad to Toronto"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
              <div style={{
                position: "absolute",
                bottom: "20px",
                left: "20px",
                backgroundColor: "rgba(139, 117, 34, 0.95)",
                padding: "15px 20px",
                borderRadius: "8px",
                color: "white"
              }}>
                <div style={{ fontSize: "1.2rem", fontWeight: "bold" }}>Islamabad</div>
                <div style={{ fontSize: "1rem" }}>Toronto</div>
                <div style={{ fontSize: "1.1rem", marginTop: "5px", fontWeight: "bold" }}>PKR399,400.00</div>
              </div>
            </div>

            {/* Offer 3: Islamabad to Kuala Lumpur */}
            <div style={{
              position: "relative",
              borderRadius: "12px",
              overflow: "hidden",
              boxShadow: "0 4px 15px rgba(0,0,0,0.15)",
              height: "400px",
              cursor: "pointer",
              transition: "transform 0.3s ease"
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.03)"}
            onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}
            >
              <img 
                src="https://images.unsplash.com/photo-1596422846543-75c6fc197f07?w=600&h=800&fit=crop"
                alt="Islamabad to Kuala Lumpur"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
              <div style={{
                position: "absolute",
                bottom: "20px",
                left: "20px",
                backgroundColor: "rgba(139, 117, 34, 0.95)",
                padding: "15px 20px",
                borderRadius: "8px",
                color: "white"
              }}>
                <div style={{ fontSize: "1.2rem", fontWeight: "bold" }}>Islamabad</div>
                <div style={{ fontSize: "1rem" }}>Kuala Lumpur</div>
                <div style={{ fontSize: "1.1rem", marginTop: "5px", fontWeight: "bold" }}>PKR142,660.00</div>
              </div>
            </div>

            {/* Offer 4: Lahore to Baku */}
            <div style={{
              position: "relative",
              borderRadius: "12px",
              overflow: "hidden",
              boxShadow: "0 4px 15px rgba(0,0,0,0.15)",
              height: "400px",
              cursor: "pointer",
              transition: "transform 0.3s ease"
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.03)"}
            onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}
            >
              <img 
                src="https://images.unsplash.com/photo-1505228395891-9a51e7e86bf6?w=600&h=800&fit=crop"
                alt="Lahore to Baku"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
              <div style={{
                position: "absolute",
                bottom: "20px",
                left: "20px",
                backgroundColor: "rgba(139, 117, 34, 0.95)",
                padding: "15px 20px",
                borderRadius: "8px",
                color: "white"
              }}>
                <div style={{ fontSize: "1.2rem", fontWeight: "bold" }}>Lahore</div>
                <div style={{ fontSize: "1rem" }}>Baku</div>
                <div style={{ fontSize: "1.1rem", marginTop: "5px", fontWeight: "bold" }}>PKR89,825.00</div>
              </div>
            </div>

            {/* Offer 5: Islamabad to Paris */}
            <div style={{
              position: "relative",
              borderRadius: "12px",
              overflow: "hidden",
              boxShadow: "0 4px 15px rgba(0,0,0,0.15)",
              height: "400px",
              cursor: "pointer",
              transition: "transform 0.3s ease"
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.03)"}
            onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}
            >
              <img 
                src="https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600&h=800&fit=crop"
                alt="Islamabad to Paris"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
              <div style={{
                position: "absolute",
                bottom: "20px",
                left: "20px",
                backgroundColor: "rgba(139, 117, 34, 0.95)",
                padding: "15px 20px",
                borderRadius: "8px",
                color: "white"
              }}>
                <div style={{ fontSize: "1.2rem", fontWeight: "bold" }}>Islamabad</div>
                <div style={{ fontSize: "1rem" }}>Paris</div>
                <div style={{ fontSize: "1.1rem", marginTop: "5px", fontWeight: "bold" }}>PKR180,540.00</div>
              </div>
            </div>

            {/* Offer 6: Karachi to Dubai */}
            <div style={{
              position: "relative",
              borderRadius: "12px",
              overflow: "hidden",
              boxShadow: "0 4px 15px rgba(0,0,0,0.15)",
              height: "400px",
              cursor: "pointer",
              transition: "transform 0.3s ease"
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.03)"}
            onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}
            >
              <img 
                src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&h=800&fit=crop"
                alt="Karachi to Dubai"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
              <div style={{
                position: "absolute",
                bottom: "20px",
                left: "20px",
                backgroundColor: "rgba(139, 117, 34, 0.95)",
                padding: "15px 20px",
                borderRadius: "8px",
                color: "white"
              }}>
                <div style={{ fontSize: "1.2rem", fontWeight: "bold" }}>Karachi</div>
                <div style={{ fontSize: "1rem" }}>Dubai</div>
                <div style={{ fontSize: "1.1rem", marginTop: "5px", fontWeight: "bold" }}>PKR65,500.00</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Chatbot />
    </div>
  );
}

export default Home;

