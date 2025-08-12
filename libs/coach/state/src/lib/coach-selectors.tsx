import { createSelector } from '@reduxjs/toolkit';
import { ICoachState } from './coach-state';

export const coachSelector = (state: any): ICoachState => state.coach;

export const profileSelector = createSelector(
  coachSelector,
  (state) => state.profile
);

export const profileLoadingStatusSelector = createSelector(
  coachSelector,
  (state) => state.profileLoadingStatus
);

export const coachReservationsSelector = createSelector(
  coachSelector,
  (state) => state.reservations
);

export const coachReservationsLoadingStatusSelector = createSelector(
  coachSelector,
  (state) => state.reservationsLoadingStatus
);
