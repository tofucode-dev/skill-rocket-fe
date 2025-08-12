import { createSelector } from '@reduxjs/toolkit';

export const authSelector = (state: any) => state.auth;

export const authLoadingStatusSelector = createSelector(
  authSelector,
  (state) => state.authLoadingStatus
);
