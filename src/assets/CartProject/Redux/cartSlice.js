import { createSlice } from '@reduxjs/toolkit';

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [], // array to store cart items
    total: 0,  // total price
  },
  reducers: {
    addToCart(state, action) {
      // Check if item is already in cart
      const existing = state.items.find(i => i.id === action.payload.id);
      if (existing) {
        
        existing.quantity++; // if exists, just increase quantity
      } else {
        state.items.push({ ...action.payload, quantity: 1 }); // else add new item
      }
      state.total += action.payload.price; // update total price
    },

    removeFromCart(state, action) {
      const item = state.items.find(i => i.id === action.payload);
      if (item) {
        state.total -= item.price * item.quantity; // subtract total of removed item
        state.items = state.items.filter(i => i.id !== action.payload); // remove from array
      }
    },

    increaseQty(state, action) {
      const item = state.items.find(i => i.id === action.payload);
      item.quantity++; // increase quantity
      state.total += item.price; // update total
    },

    decreaseQty(state, action) {
      const item = state.items.find(i => i.id === action.payload);
      if (item.quantity > 1) {
        item.quantity--; // decrease quantity
        state.total -= item.price; // update total
      }
    },

    clearCart(state) {
      state.items = []; // empty cart
      state.total = 0; // reset total
    },
  },
});

// Export actions to use in components
export const { addToCart, removeFromCart, increaseQty, decreaseQty, clearCart } = cartSlice.actions;

// Export reducer to add in store
export default cartSlice.reducer;
