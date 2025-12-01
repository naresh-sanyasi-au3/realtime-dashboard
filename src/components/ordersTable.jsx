import React from "react";
import { api } from "../api.js";

export default function OrdersTable({ orders = [] }) {
  async function changeStatus(id, status) {
    try {
      await api.patch(`/orders/${id}/status`, { status });
      // server emits event and frontend updates via socket -> App.jsx listener
    } catch (err) {
      alert(err?.response?.data?.error || err.message);
    }
  }

  return (
    <div
      style={{
        width: "50%",
        margin: "40px auto",
        background: "#f2f2f2",
        padding: "20px",
        borderRadius: "8px",
        boxShadow: "0px 3px 8px rgba(0,0,0,0.1)",
      }}
    >
      <h3 style={{ textAlign: "center", marginBottom: "20px" }}>
        List of Orders
      </h3>

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
        }}
      >
        <thead>
          <tr style={{ borderBottom: "2px solid #ddd" }}>
            <th style={{ padding: "10px", textAlign: "left" }}>ID</th>
            <th style={{ padding: "10px", textAlign: "left" }}>Customer</th>
            <th style={{ padding: "10px", textAlign: "left" }}>Amount</th>
            <th style={{ padding: "10px", textAlign: "left" }}>Status</th>
            <th style={{ padding: "10px", textAlign: "left" }}>Actions</th>
          </tr>
        </thead>

        <tbody>
          {orders.map((o) => (
            <tr
              key={o.id}
              style={{
                borderBottom: "1px solid #e5e7eb",
              }}
            >
              <td style={{ padding: "10px" }}>#{o.id}</td>
              <td style={{ padding: "10px" }}>{o.customer}</td>
              <td style={{ padding: "10px" }}>
                ₹{parseFloat(o.amount).toFixed(2)}
              </td>
              <td style={{ padding: "10px" }}>{o.status}</td>

              <td style={{ padding: "10px" }}>
                {/* Delivered Button */}
                <button
                  style={{
                    padding: "6px 12px",
                    marginRight: "6px",
                    background: "#16a34a",
                    color: "white",
                    border: "none",
                    borderRadius: "4px",
                    cursor: "pointer",
                  }}
                  onMouseOver={(e) => (e.target.style.opacity = "0.8")}
                  onMouseOut={(e) => (e.target.style.opacity = "1")}
                  onClick={() => changeStatus(o.id, "delivered")}
                >
                  Delivered
                </button>

                {/* Cancel Button */}
                <button
                  style={{
                    padding: "6px 12px",
                    marginRight: "6px",
                    background: "#f59e0b",
                    color: "white",
                    border: "none",
                    borderRadius: "4px",
                    cursor: "pointer",
                  }}
                  onMouseOver={(e) => (e.target.style.opacity = "0.8")}
                  onMouseOut={(e) => (e.target.style.opacity = "1")}
                  onClick={() => changeStatus(o.id, "canceled")}
                >
                  Cancel
                </button>

                {/* Reject Button */}
                <button
                  style={{
                    padding: "6px 12px",
                    background: "#dc2626",
                    color: "white",
                    border: "none",
                    borderRadius: "4px",
                    cursor: "pointer",
                  }}
                  onMouseOver={(e) => (e.target.style.opacity = "0.8")}
                  onMouseOut={(e) => (e.target.style.opacity = "1")}
                  onClick={() => changeStatus(o.id, "rejected")}
                >
                  Reject
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
