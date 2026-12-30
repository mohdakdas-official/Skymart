import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

import {
  registerUser,
  loginUser,
  getCurrentUser,
  saveSession,
  logoutUser,
} from "../../services/authService";

// Register
export const register = createAsyncThunk(
  "auth/register",
  async (userData, { rejectWithValue }) => {
    try {
      const user = await registerUser(userData);
      saveSession(user);
      return user;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);

// Login
export const login = createAsyncThunk(
  "auth/login",
  async (credentials, { rejectWithValue }) => {
    try {
      const user = await loginUser(credentials);
      saveSession(user);
      return user;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);

// Logout
export const logout = createAsyncThunk("auth/logout", async () => {
  logoutUser();
});

const initialState = {
  user: getCurrentUser(),
  status: "idle",
  error: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,

  reducers: {
    clearAuthError: (state) => {
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    builder
      // Register
      .addCase(register.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(register.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.user = action.payload;
      })
      .addCase(register.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || "Registration failed.";
      })

      // Login
      .addCase(login.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.user = action.payload;
      })
      .addCase(login.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || "Login failed.";
      })

      // Logout
      .addCase(logout.fulfilled, (state) => {
        state.user = null;
        state.status = "idle";
        state.error = null;
      });
  },
});

export const { clearAuthError } = authSlice.actions;

export default authSlice.reducer;

// Selectors
export const selectUser = (state) => state.auth.user;

export const selectIsAuthenticated = (state) => Boolean(state.auth.user);

export const selectAuthStatus = (state) => state.auth.status;

export const selectAuthError = (state) => state.auth.error;
