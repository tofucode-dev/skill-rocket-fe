import { IUser } from '@skill-rocket-fe/shared/types';
import { CaseReducer, createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface IUserState {
  user?: IUser;
}

const initialState: IUserState = {
  user: undefined
};

type UserReducer<ActionPayload> = CaseReducer<
  IUserState,
  PayloadAction<ActionPayload>
>;

const userLogin: UserReducer<IUser> = (state, { payload: user }) => {
  state.user = user;
};

const userLogout: CaseReducer<IUserState> = (state) => {
  state.user = initialState.user;
};

export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    userLogin,
    userLogout
  }
});

export const userActions = userSlice.actions;
export const userReducer = userSlice.reducer;
