import { createSlice } from "@reduxjs/toolkit";

// This is the first state of our orders.
// We start with an empty list and some basic stats.
const initialState = { 
  list: [], 
  stats: { total: 0, delivered: 0, pending: 0, canceled: 0 } 
};

const orderSlice = createSlice({
  name: "orders",
  initialState,
  reducers: {
    // Replace the whole order list with new data
    setOrders(state, action) { 
      state.list = action.payload; 
    },

    // Replace the stats with new stats
    setStats(state, action) { 
      state.stats = action.payload; 
    },

    // Add a new order at the beginning of the list
    addOrder(state, action) { 
      state.list.unshift(action.payload); 
    },

    // Update an order if it exists, otherwise add it
    updateOrder(state, action) {
      const idx = state.list.findIndex(o => o.id === action.payload.id);
      if (idx !== -1) {
        // If order found, update it
        state.list[idx] = action.payload;
      } else {
        // If not found, add it to the top
        state.list.unshift(action.payload);
      }
    }
  }
});

// Export the actions so we can use them in other files
export const { setOrders, setStats, addOrder, updateOrder } = orderSlice.actions;

// Export the reducer to use in the store
export default orderSlice.reducer;
