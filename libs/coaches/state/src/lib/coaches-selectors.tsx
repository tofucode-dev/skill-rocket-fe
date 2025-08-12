import { createSelector } from '@reduxjs/toolkit';
import { ICoachesState } from './coaches-state';

export const coachesSelector = (state: any): ICoachesState => state.coaches;

export const boardDataSelector = createSelector(
  coachesSelector,
  (state) => state.boardData
);

export const boardDataLoadingStatusSelector = createSelector(
  coachesSelector,
  (state) => state.boardDataLoadingStatus
);

export const featuredCoachesSelector = createSelector(
  coachesSelector,
  (state) => state.featuredCoaches
);

export const featuredCoachesLoadingStatusSelector = createSelector(
  coachesSelector,
  (state) => state.featuredCoachesLoadingStatus
);

export const coachPageDataLoadingStatusSelector = createSelector(
  coachesSelector,
  (state) => state.coachPageDataLoadingStatus
);

export const coachPageDataSelector = createSelector(
  coachesSelector,
  (state) => state.coachPageData
);

export const selectedCoachIdSelector = createSelector(
  coachesSelector,
  (state) => state.selectedCoachId
);
