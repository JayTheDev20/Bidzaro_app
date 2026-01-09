import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface WishlistState {
  itemCount: number;
}

const initialState: WishlistState = {
  itemCount: 0,
};

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState,
  reducers: {
    setWishlistCount: (state, action: PayloadAction<number>) => {
      state.itemCount = action.payload;
    },
    incrementWishlist: (state) => {
      state.itemCount += 1;
    },
    decrementWishlist: (state) => {
      state.itemCount = Math.max(0, state.itemCount - 1);
    },
    clearWishlist: (state) => {
      state.itemCount = 0;
    },
  },
});

export const { setWishlistCount, incrementWishlist, decrementWishlist, clearWishlist } = wishlistSlice.actions;
export default wishlistSlice.reducer;
