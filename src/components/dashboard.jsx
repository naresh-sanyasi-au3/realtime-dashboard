import React from "react";
import RechartsBar from "./charts/rechartsBar.jsx";
import ChartjsLine from "./charts/chartjsLine.jsx";
import D3Bar from "./charts/d3Bar.jsx";
import DoughnutChart from "./charts/doughnutChart.jsx";
import { useSelector } from "react-redux";

export default function Dashboard() {
  // get the list of all orders from Redux store
  const orders = useSelector((s) => s.orders.list);

  // get the stats (total, delivered, pending, canceled)
  const stats = useSelector((s) => s.orders.stats);

  return (
    <div
      style={{
        padding: 20,
        fontFamily: "Inter, sans-serif",
        background: "#f7fafc",
        minHeight: "100vh",
      }}
    >
      {/* top header (empty for now) */}
      <header
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      ></header>

      {/* Cards showing simple statistics */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4,1fr)",
          gap: 12,
          marginTop: 12,
        }}
      >
        <Card title="Total Orders" value={stats.total} />
        <Card title="Delivered" value={stats.delivered} color="#059669" />
        <Card title="Pending" value={stats.pending} color="#b45309" />
        <Card title="Canceled" value={stats.canceled} color="#dc2626" />
      </div>

      {/* Row with line chart and doughnut chart */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 12,
          marginTop: 12,
        }}
      >
        {/* Line chart for last 15 days */}
        <div style={{ ...panel }}>
          <h3>Sales Chart (Last 15 Days)</h3>
          <div style={{ height: 240 }}>
            <ChartjsLine orders={orders} />
          </div>
        </div>

        {/* Doughnut chart for distribution */}
        <div>
          <div style={{ ...panel }}>
            <h3>Distribution</h3>
            <div style={{ height: 240 }}>
              <DoughnutChart
                delivered={stats.delivered}
                pending={stats.pending}
                canceled={stats.canceled}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Row with monthly bar chart and last 10 order chart */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 12,
          marginTop: 12,
        }}
      >
        {/* Monthly bar chart */}
        <div>
          <div style={panel}>
            <h3>Monthly Chart (Last 6 Months)</h3>
            <div style={{ height: 300 }}>
              <RechartsBar orders={orders} />
            </div>
          </div>
        </div>

        {/* D3 chart for last 10 orders */}
        <div>
          <div style={panel}>
            <h3>Order Chart (Last 10 Orders)</h3>
            <div style={{ height: 300 }}>
              <D3Bar orders={orders} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Small card component to show stats
function Card({ title, value, color }) {
  return (
    <div
      style={{
        background: "#fff",
        padding: 16,
        borderRadius: 8,
        boxShadow: "0 1px 6px rgba(0,0,0,0.06)",
      }}
    >
      {/* Title of the card */}
      <small>{title}</small>

      {/* Value of the card */}
      <div
        style={{
          fontSize: 26,
          fontWeight: 700,
          marginTop: 8,
          color: color || "#000",
        }}
      >
        {value}
      </div>
    </div>
  );
}

// shared panel style used in multiple places
const panel = {
  background: "#fff",
  padding: 16,
  borderRadius: 8,
  boxShadow: "0 1px 6px rgba(0,0,0,0.06)",
};
