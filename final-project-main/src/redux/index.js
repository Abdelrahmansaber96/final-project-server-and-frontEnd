import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice";
import propertiesReducer from "./slices/propertySlice";
import usersReducer from "./slices/userSlice";
import dealsReducer from "./slices/dealSlice";
import contractsReducer from "./slices/contractSlice";
import paymentsReducer from "./slices/paymentSlice";


export const myStore = configureStore({
  reducer: {
    authReducer,
    propertiesReducer,
    usersReducer,
    dealsReducer,
    contractsReducer,
    paymentsReducer,
  },
});
