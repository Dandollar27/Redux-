import { createSlice } from "@reduxjs/toolkit";

const initialState = [];

const cartRedux = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const existingItem = state.find(
        (item) => item.id === action.payload.id
      );

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.push({ ...action.payload, quantity: 1 });
      }
    },

    addOne: (state, action) => {
      const item = state.find(
        (item) => item.id === action.payload
      );
      if (item) {
        item.quantity += 1;
      }
    },

    minusOne: (state, action) => {
      const item = state.find(
        (item) => item.id === action.payload
      );

      if (item) {
        if (item.quantity > 1) {
          item.quantity -= 1;
        } else {
          return state.filter(
            (i) => i.id !== action.payload
          );
        }
      }
    },

    removeItem: (state, action) => {
      return state.filter(
        (item) => item.id !== action.payload
      );
    },
  },
});

export const {
  addToCart,
  addOne,
  minusOne,
  removeItem,
} = cartRedux.actions;

export default cartRedux.reducer;