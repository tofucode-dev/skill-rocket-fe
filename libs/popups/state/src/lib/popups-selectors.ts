import { createSelector } from '@reduxjs/toolkit';

export const popupsSelector = (state: any) => state.popups;

export const modalOpenSelector = createSelector(
  popupsSelector,
  (state) => state.modal.open
);

export const modalTypeSelector = createSelector(
  popupsSelector,
  (state) => state.modal.type
);

export const modalPropsSelector = createSelector(
  popupsSelector,
  (state) => state.modal.props
);

export const modalMessageSelector = createSelector(
  popupsSelector,
  (state) => state.modal.message
);

export const modalDisableCloseSelector = createSelector(
  popupsSelector,
  (state) => state.modal.disableClose
);

export const snackbarTypeSelector = createSelector(
  popupsSelector,
  (state) => state.snackbar.type
);

export const snackbarOpenSelector = createSelector(
  popupsSelector,
  (state) => state.snackbar.open
);

export const snackbarMessageSelector = createSelector(
  popupsSelector,
  (state) => state.snackbar.message
);

export const snackbarTitleSelector = createSelector(
  popupsSelector,
  (state) => state.snackbar.title
);

export const snackbarMessageComponentSelector = createSelector(
  popupsSelector,
  (state) => state.snackbar.messageComponent
);
