import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { apiAxios } from "../../axios";

// ✅ Create a new contract
export const createContract = createAsyncThunk(
  "contracts/createContract",
  async (contractData, { rejectWithValue }) => {
    try {
      const res = await apiAxios.post("/contracts/contracts", contractData);
      return res.data.contract;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// ✅ Get all contracts for current user
export const getUserContracts = createAsyncThunk(
  "contracts/getUserContracts",
  async (userId, { rejectWithValue }) => {
    try {
      const res = await apiAxios.get(`/contracts/contracts/user/${userId}`);
      return res.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// ✅ Sign contract (buyer or seller)
export const signContract = createAsyncThunk(
  "contracts/signContract",
  async (contractId, { rejectWithValue }) => {
    try {
      const res = await apiAxios.post(`/contracts/contracts/${contractId}/sign`);
      return res.data.contract;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// ✅ Mark payment plan item as paid
export const markPaymentPaid = createAsyncThunk(
  "contracts/markPaymentPaid",
  async ({ contractId, paymentIndex }, { rejectWithValue }) => {
    try {
      const res = await apiAxios.patch(
        `/contracts/contracts/${contractId}/payment-plan/${paymentIndex}`
      );
      return res.data.contract;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

const contractSlice = createSlice({
  name: "contracts",
  initialState: {
    contracts: [],
    currentContract: null,
    loading: false,
    error: null,
  },
  reducers: {
    clearCurrentContract: (state) => {
      state.currentContract = null;
    },
    clearContractsError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Create Contract
      .addCase(createContract.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createContract.fulfilled, (state, action) => {
        state.loading = false;
        state.contracts.unshift(action.payload);
      })
      .addCase(createContract.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Get User Contracts
      .addCase(getUserContracts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getUserContracts.fulfilled, (state, action) => {
        state.loading = false;
        state.contracts = action.payload;
      })
      .addCase(getUserContracts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Sign Contract
      .addCase(signContract.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(signContract.fulfilled, (state, action) => {
        state.loading = false;
        // Update in contracts array
        const index = state.contracts.findIndex(
          (contract) => contract._id === action.payload._id
        );
        if (index !== -1) {
          state.contracts[index] = action.payload;
        }
        // Update current contract
        if (state.currentContract?._id === action.payload._id) {
          state.currentContract = action.payload;
        }
      })
      .addCase(signContract.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Mark Payment Paid
      .addCase(markPaymentPaid.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(markPaymentPaid.fulfilled, (state, action) => {
        state.loading = false;
        // Update in contracts array
        const index = state.contracts.findIndex(
          (contract) => contract._id === action.payload._id
        );
        if (index !== -1) {
          state.contracts[index] = action.payload;
        }
        // Update current contract
        if (state.currentContract?._id === action.payload._id) {
          state.currentContract = action.payload;
        }
      })
      .addCase(markPaymentPaid.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearCurrentContract, clearContractsError } =
  contractSlice.actions;
export default contractSlice.reducer;
