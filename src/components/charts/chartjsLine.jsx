
import React from "react";
import { Line } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend);

export default function ChartjsLine({ orders = [] }) {
  const days = 15;

  const labels = [];
  const map = {};

  // Create last 15 days in correct order (NEW → OLD)
  for (let i = days; i >= 1; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i+1);

    const key = d.toISOString().slice(0, 10);

    labels.push(key);   // Keep labels in correct order
    map[key] = 0;       // initialize
  }

  // Fill amounts
  orders.forEach(o => {
    const key = o.createdAt.slice(0, 10);
    if (map[key] !== undefined) {
      map[key] += parseFloat(o.amount);
    }
  });

  const data = {
    labels,
    datasets: [
      {
        label: "Sales",
        data: labels.map(l => map[l]),   // match correct order
        tension: 0.3,
        borderColor: "#3b82f6",
        backgroundColor: "#93c5fd",
      }
    ]
  };

  return <Line data={data} />;
}

