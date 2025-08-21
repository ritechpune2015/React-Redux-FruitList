import { createSlice } from "@reduxjs/toolkit";
const counterSlice =createSlice({
  name:'counter',
  initialState:{value:10},
  reducers:{
     increment(state){ //action
       state.value++;
     },
     decrement(state){ //action
      state.value--;
     }
  }
});
export const {increment,decrement} = counterSlice.actions;
export default counterSlice.reducer;
