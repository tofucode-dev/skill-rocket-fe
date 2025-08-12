import {
  ActionReducerMapBuilder,
  CaseReducer,
  createSlice,
  PayloadAction
} from '@reduxjs/toolkit';
import { loadUserFromToken } from './auth-thunks';
import { STATUS } from '@skill-rocket-fe/shared/types';

interface ICredentials {
  accessToken: string;
  refreshToken: string;
}

/* eslint-disable-next-line */
export interface IAuthState {
  accessToken?: string;
  refreshToken?: string;
  authLoadingStatus: STATUS;
}

const initialState: IAuthState = {
  accessToken: undefined,
  refreshToken: undefined,
  authLoadingStatus: STATUS.NEW
};

const saveCredentials: CaseReducer<IAuthState, PayloadAction<ICredentials>> = (
  state,
  { payload: credentials }
) => {
  const { accessToken, refreshToken } = credentials;
  state.accessToken = accessToken;
  state.refreshToken = refreshToken;
};

const removeCredentials: CaseReducer<IAuthState> = (state) => {
  state.accessToken = initialState.accessToken;
  state.refreshToken = initialState.refreshToken;
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: { saveCredentials, removeCredentials },
  extraReducers: (builder: ActionReducerMapBuilder<IAuthState>) => {
    builder
      .addCase(loadUserFromToken.pending, (state) => {
        state.authLoadingStatus = STATUS.ONGOING;
      })
      .addCase(loadUserFromToken.rejected, (state) => {
        state.authLoadingStatus = STATUS.ERROR;
      })
      .addCase(loadUserFromToken.fulfilled, (state) => {
        state.authLoadingStatus = STATUS.SUCCESS;
      });
  }
});

export const authState = {
  actions: authSlice.actions,
  reducer: authSlice.reducer
};

export const authActions = authSlice.actions;
export const authReducer = authSlice.reducer;
