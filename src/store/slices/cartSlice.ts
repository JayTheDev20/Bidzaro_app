import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface CartState {
  itemCount: number;
  total: number;
}

const initialState: CartState = {
  itemCount: 0,
  total: 0,
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    setCartCount: (state, action: PayloadAction<number>) => {
      state.itemCount = action.payload;
    },
    setCartTotal: (state, action: PayloadAction<number>) => {
      state.total = action.payload;
    },
    incrementCart: (state) => {
      state.itemCount += 1;
    },
    decrementCart: (state) => {
      state.itemCount = Math.max(0, state.itemCount - 1);
    },
    clearCart: (state) => {
      state.itemCount = 0;
      state.total = 0;
    },
  },
});

export const { setCartCount, setCartTotal, incrementCart, decrementCart, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
