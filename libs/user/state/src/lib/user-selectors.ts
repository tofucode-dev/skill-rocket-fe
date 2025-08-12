import { createSelector } from '@reduxjs/toolkit';
import { IUserState } from './user-state';

export const _userSelector = (state: any): IUserState => state.user;

export const userSelector = createSelector(
  _userSelector,
  (state) => state.user
);
