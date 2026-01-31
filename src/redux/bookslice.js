import { createSlice } from "@reduxjs/toolkit";
import dummyBooks from "../data/dummyBooks";

/*
  This slice manages the global state of books in the library.
  Initial data is loaded from dummyBooks.
*/

const bookSlice = createSlice({
  name: "books",

  // Initial state contains an array of book objects
  initialState: dummyBooks,

  reducers: {
    // Action to add a new book to the library
    addBook: (state, action) => {
      /*
        As per assignment requirement:
        - Newly added book should appear at the beginning
        - Redux Toolkit allows direct mutation (uses Immer internally)
      */
      state.unshift(action.payload);
    },
  },
});

// Export actions
export const { addBook } = bookSlice.actions;

// Export reducer
export default bookSlice.reducer;
