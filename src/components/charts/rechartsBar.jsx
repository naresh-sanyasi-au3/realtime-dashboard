import React from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

export default function RechartsBar({ orders = [] }) {

  // If orders is empty or not an array, show message
  if (!Array.isArray(orders) || orders.length === 0) {
    return (
      <div
        style={{
          width: "100%",
          height: "300px",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <p>No data available</p>
      </div>
    );
  }

  const monthlyTotals = {}; // store total amount month-by-month

  // Go through each order and group them by month
  orders.forEach((order) => {
    const date = new Date(order.createdAt);
    if (isNaN(date)) return; // skip bad dates

    // Convert date to something like "Jan 2025"
    const monthKey = date.toLocaleString("default", {
      month: "short",
      year: "numeric",
    });

    // Add amount to that month
    monthlyTotals[monthKey] =
      (monthlyTotals[monthKey] || 0) + Number(order.amount || 0);
  });

  // Convert object into an array for Recharts
  const data = Object.entries(monthlyTotals).map(([month, total]) => ({
    name: month,
    value: total,
  })).slice(0, 6); // only keep last 6 months


  console.log("FINAL DATA FOR CHART:", data); // helpful for debugging

  return (
    <div style={{ width: "100%", height: "300px" }}>
      <ResponsiveContainer width="100%" height="100%">
        {/* Bar chart with month as X and amount as Y */}
        <BarChart data={data}>
          <XAxis dataKey="name" />   {/* month */}
          <YAxis />                  {/* amount */}
          <Tooltip />                {/* hover info */}
          <Bar dataKey="value" fill="#8884d8" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
