import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { apiAxios } from "../../axios";

// ✅ Create a new payment
export const createPayment = createAsyncThunk(
  "payments/createPayment",
  async (paymentData, { rejectWithValue }) => {
    try {
      const res = await apiAxios.post("/payments/payments", paymentData);
      return res.data.payment;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// ✅ Get all payments for current user
export const getUserPayments = createAsyncThunk(
  "payments/getUserPayments",
  async (contractId = null, { rejectWithValue }) => {
    try {
      const url = contractId
        ? `/payments/payments?contractId=${contractId}`
        : "/payments/payments";
      const res = await apiAxios.get(url);
      return res.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// ✅ Update payment status
export const updatePaymentStatus = createAsyncThunk(
  "payments/updatePaymentStatus",
  async ({ paymentId, status }, { rejectWithValue }) => {
    try {
      const res = await apiAxios.patch(`/payments/payments/${paymentId}/status`, {
        status,
      });
      return res.data.payment;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

const paymentSlice = createSlice({
  name: "payments",
  initialState: {
    payments: [],
    currentPayment: null,
    loading: false,
    error: null,
  },
  reducers: {
    clearCurrentPayment: (state) => {
      state.currentPayment = null;
    },
    clearPaymentsError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Create Payment
      .addCase(createPayment.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createPayment.fulfilled, (state, action) => {
        state.loading = false;
        state.payments.unshift(action.payload);
      })
      .addCase(createPayment.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Get User Payments
      .addCase(getUserPayments.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getUserPayments.fulfilled, (state, action) => {
        state.loading = false;
        state.payments = action.payload;
      })
      .addCase(getUserPayments.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Update Payment Status
      .addCase(updatePaymentStatus.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updatePaymentStatus.fulfilled, (state, action) => {
        state.loading = false;
        // Update in payments array
        const index = state.payments.findIndex(
          (payment) => payment._id === action.payload._id
        );
        if (index !== -1) {
          state.payments[index] = action.payload;
        }
        // Update current payment
        if (state.currentPayment?._id === action.payload._id) {
          state.currentPayment = action.payload;
        }
      })
      .addCase(updatePaymentStatus.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearCurrentPayment, clearPaymentsError } = paymentSlice.actions;
export default paymentSlice.reducer;
