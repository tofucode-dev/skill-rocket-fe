import { createSelector } from '@reduxjs/toolkit';

export const navigationSelector = (state: any) => state.navigation;

export const selectedGameSelector = createSelector(
  navigationSelector,
  (state) => state.selectedGame
);

export const selectedContextSelector = createSelector(
  navigationSelector,
  (state) => state.selectedContext
);
