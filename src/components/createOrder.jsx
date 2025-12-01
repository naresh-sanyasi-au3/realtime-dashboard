import React, { useState } from "react";
import { api } from "../api.js";

export default function CreateOrder() {
  // save the customer name
  const [customer, setCustomer] = useState("");

  // save the amount value
  const [amount, setAmount] = useState("");

  // shows loading state when sending the form
  const [loading, setLoading] = useState(false);

  // this runs when the user submits the form
  async function submit(e) {
    e.preventDefault(); // stop page refresh
    setLoading(true);   // show loading

    try {
      // send new order to the server
      await api.post("/orders", { 
        customer, 
        amount: parseFloat(amount), 
        status: "pending" 
      });

      // clear inputs after success
      setCustomer(""); 
      setAmount("");
    } catch (err) {
      // show error message if something goes wrong
      alert(err?.response?.data?.error || err.message);
    } finally {
      setLoading(false); // stop loading
    }
  }

  return (
    <div
      style={{
        width: "400px",
        margin: "140px auto",
        background: "#f2f2f2",
        padding: "20px",
        borderRadius: "8px",
        boxShadow: "0px 3px 8px rgba(0,0,0,0.1)",
      }}
    >
      <h3 style={{ textAlign: "center", marginBottom: "20px" }}>
        Create Order
      </h3>

      {/* Form for creating an order */}
      <form onSubmit={submit} style={{ display: "grid", gap: "16px" }}>
        
        {/* Customer Input */}
        <input
          placeholder="Customer"
          value={customer}
          onChange={(e) => setCustomer(e.target.value)}
          style={{
            padding: "10px",
            borderRadius: "5px",
            border: "1px solid #ccc",
            fontSize: "16px",
          }}
        />

        {/* Amount Input */}
        <input
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          type="number"
          step="0.01"
          style={{
            padding: "10px",
            borderRadius: "5px",
            border: "1px solid #ccc",
            fontSize: "16px",
          }}
        />

        {/* Submit Button */}
        <button
          disabled={loading}     // disable button while loading
          type="submit"
          style={{
            padding: "10px",
            background: loading ? "#9ca3af" : "#2563eb",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: loading ? "not-allowed" : "pointer",
            fontSize: "16px",
          }}
          onMouseOver={(e) => {
            if (!loading) e.target.style.background = "#1e40af"; // darker on hover
          }}
          onMouseOut={(e) => {
            if (!loading) e.target.style.background = "#2563eb"; // back to normal
          }}
        >
          {loading ? "Creating..." : "Create"}
        </button>
      </form>
    </div>
  );
}
