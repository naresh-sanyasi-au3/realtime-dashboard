import React, { useEffect } from "react";
import Dashboard from "./components/dashboard.jsx";
import { api } from "./api.js";
import { useDispatch, useSelector } from "react-redux";
import { setOrders, setStats, addOrder, updateOrder } from "./store/orderSlice.js";
import { socket } from "./socket.js";

import { BrowserRouter, Routes, Route } from "react-router-dom";
import CreateOrder from "./components/createOrder.jsx";
import OrdersTable from "./components/ordersTable.jsx";
import Navbar from "./components/navBar.jsx";

export default function App() {
  // lets us send actions to Redux
  const dispatch = useDispatch();

  // get the list of orders from Redux store
  const orders = useSelector(s => s.orders.list);

  useEffect(() => {
    // load orders and stats when the app starts
    async function load() {
      try {
        // get orders and stats at the same time
        const [ordersRes, statsRes] = await Promise.all([
          api.get("/orders"), 
          api.get("/orders/stats")
        ]);

        // save them in Redux
        dispatch(setOrders(ordersRes.data));
        dispatch(setStats(statsRes.data));
      } catch (err) {
        console.error("Failed to fetch initial data", err);
      }
    }

    load();

    // listen for real-time updates from the server
    socket.on("orders:update", (payload) => {
      if (!payload || !payload.order) return;

      // if a new order is created
      if (payload.action === "created") {
        dispatch(addOrder(payload.order));
      }

      // if an existing order is updated
      if (payload.action === "updated") {
        dispatch(updateOrder(payload.order));
      }

      // always refresh the stats after any change
      api.get("/orders/stats")
        .then(r => dispatch(setStats(r.data)))
        .catch(() => {});
    });

    // stop listening when the component is removed
    return () => {
      socket.off("orders:update");
    };
  }, [dispatch]);

  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Routes>
          {/* home page dashboard */}
          <Route path="/" element={<Dashboard />} />

          {/* page to create a new order */}
          <Route path="/create" element={<CreateOrder />} />

          {/* page to show all orders */}
          <Route path="/list" element={<OrdersTable orders={orders} />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}
