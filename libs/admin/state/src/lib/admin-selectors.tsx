import { createSelector } from '@reduxjs/toolkit';
import { IAdminState } from './admin-state';

export const adminSelector = (state: any): IAdminState => state.admin;

export const usersSelector = createSelector(
  adminSelector,
  (state) => state.users
);

export const usersLoadingStatusSelector = createSelector(
  adminSelector,
  (state) => state.usersLoadingStatus
);

export const reservationsSelector = createSelector(
  adminSelector,
  (state) => state.reservations
);

export const reservationsLoadingStatusSelector = createSelector(
  adminSelector,
  (state) => state.reservationsLoadingStatus
);

export const coachProfileSelector = createSelector(
  adminSelector,
  (state) => state.coachProfile
);

export const coachProfileLoadingStatusSelector = createSelector(
  adminSelector,
  (state) => state.coachProfileLoadingStatus
);

export const studentProfileSelector = createSelector(
  adminSelector,
  (state) => state.studentProfile
);

export const studentProfileLoadingStatusSelector = createSelector(
  adminSelector,
  (state) => state.coachProfileLoadingStatus
);
