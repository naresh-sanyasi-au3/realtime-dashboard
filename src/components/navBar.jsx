import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav
      style={{
        padding: "12px 20px",
        background: "#1e293b",
        color: "white",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}>
       <Link style={{ color: "white", textDecoration: "none" }} to="/"><h2 style={{ margin: 0 }}>Realtime Dashboard</h2></Link>
      <div style={{ display: "flex", gap: "20px" }}>
        <Link style={{ color: "white", textDecoration: "none" }} to="/list">Order List</Link>
        <Link style={{ color: "white", textDecoration: "none" }} to="/create">Create Order</Link>
      </div>
    </nav>
  );
}
