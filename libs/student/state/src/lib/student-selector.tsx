import { createSelector } from '@reduxjs/toolkit';
import { IStudentState } from './student-state';

export const studentSelector = (state: any): IStudentState => state.student;

export const profileSelector = createSelector(
  studentSelector,
  (state) => state.profile
);

export const profileLoadingStatusSelector = createSelector(
  studentSelector,
  (state) => state.profileLoadingStatus
);

export const studentReservationsSelector = createSelector(
  studentSelector,
  (state) => state.reservations
);

export const studentReservationsLoadingStatusSelector = createSelector(
  studentSelector,
  (state) => state.reservationsLoadingStatus
);
