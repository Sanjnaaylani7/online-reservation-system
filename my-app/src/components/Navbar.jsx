// import React from "react";

// function Navbar() {
//   return (
//     <nav style={{ padding: "10px", backgroundColor: "#eee" }}>
      
//       <a href="#" style={{ margin: "10px" }}>Pia</a>
//       <a href="#" style={{ margin: "10px" }}>Home</a>
//       <a href="#" style={{ margin: "10px" }}>Login</a>
//       <a href="#" style={{ margin: "10px" }}>Sign up</a>
//       <a href="#" style={{ margin: "10px" }}>Reservation</a>
//     </nav>
//   );
// }

// export default Navbar;



import React from "react";
import Logo from "../assets/logo.svg"; // path to your logo

function Navbar() {
  return (
    <nav
      style={{
        padding: "10px 20px",
        backgroundColor: "#eee",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      {/* Logo + Name */}
      <div style={{ display: "flex", alignItems: "center" }}>
        <img
          src={Logo}
          alt="PIA Logo"
          style={{ height: "50px", width: "50px", marginRight: "10px" }}
        />
        <span style={{ fontSize: "1.5rem", fontWeight: "bold", color: "#333" }}>
          PIA Online Reservation
        </span>
      </div>

      {/* Links */}
      <div>
        <a href="#" style={{ margin: "10px" }}>Home</a>
        <a href="#" style={{ margin: "10px" }}>Login</a>
        <a href="#" style={{ margin: "10px" }}>Reservation</a>
      </div>
    </nav>
  );
}

export default Navbar;
