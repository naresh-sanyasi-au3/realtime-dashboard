import React from "react";
import { Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from "chart.js";

// Tell Chart.js which parts we want to use
ChartJS.register(ArcElement, Tooltip, Legend);

export default function DoughnutChart({
  delivered = 0,
  pending = 0,
  canceled = 0
}) {
  
  // total values (used to check if chart is empty)
  const total = delivered + pending + canceled;

  // If everything is zero, show a dummy chart so it doesn't crash
  const safeDelivered = total === 0 ? 1 : delivered;
  const safePending = total === 0 ? 1 : pending;
  const safeCanceled = total === 0 ? 1 : canceled;

  // chart data with labels and numbers
  const data = {
    labels: ["Delivered", "Pending", "Canceled"],
    datasets: [
      {
        data: [safeDelivered, safePending, safeCanceled], // values
        backgroundColor: ["#4CAF50", "#FFC107", "#F44336"], // colors
        hoverOffset: 8, // how far slice moves on hover
        borderWidth: 1,
        cutout: "60%" // makes it a donut instead of a pie
      }
    ]
  };

  // chart settings
  const options = {
    responsive: true,              // resize with container
    maintainAspectRatio: false,    // allows custom height
    plugins: {
      legend: { position: "bottom" } // move labels under chart
    }
  };

  return (
    <div style={{ width: "100%", height: "260px" }}>
      {/* render the chart */}
      <Doughnut data={data} options={options} />
    </div>
  );
}
