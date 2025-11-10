"use client";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type AuthUser = { id: string; name: string; email: string; role: "user" | "admin" };
type AuthState = { user: AuthUser | null; accessToken: string | null; refreshToken: string | null };

const initialState: AuthState = { user: null, accessToken: null, refreshToken: null };

const authSlice = createSlice({
	name: "auth",
	initialState,
	reducers: {
		setCredentials(
			state,
			action: PayloadAction<{ user: AuthUser; accessToken: string; refreshToken: string }>
		) {
			state.user = action.payload.user;
			state.accessToken = action.payload.accessToken;
			state.refreshToken = action.payload.refreshToken;
		},
		clearCredentials(state) {
			state.user = null;
			state.accessToken = null;
			state.refreshToken = null;
		}
	}
});

export const { setCredentials, clearCredentials } = authSlice.actions;
export default authSlice.reducer;


