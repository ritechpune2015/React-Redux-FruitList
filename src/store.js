import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./cousterSlice";
import fruitReducer from "./fruitSlice";
export const store=configureStore({
  reducer:{
    counter:counterReducer,
    fruits:fruitReducer
  }
});