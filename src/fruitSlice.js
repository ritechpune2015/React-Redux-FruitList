import { createSlice } from "@reduxjs/toolkit";
const fruitSlice=createSlice({
  name:'fruitlist',
  initialState:{
    fruititems:['Apple','Mango','Orange']
  },
  reducers:{
    addFruit:(state,action)=>{
      state.fruititems.push(action.payload);
    },
    removeFruit:(state,action)=>{
     state.fruititems=state.fruititems.filter(item=>item!=action.payload);
    }
  }
})

export const {addFruit,removeFruit}=fruitSlice.actions;
export default fruitSlice.reducer;
