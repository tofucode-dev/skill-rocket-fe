import { CaseReducer, createSlice, PayloadAction } from '@reduxjs/toolkit';
import React from 'react';

export enum MODAL_TYPE {
  DELETE_USER = 'DELETE_USER',
  CONFIRM_BOOKING = 'CONFIRM_BOOKING'
}

export enum SNACKBAR_TYPE {
  SUCCESS = 'SUCCESS',
  FAILURE = 'FAILURE',
  INFO = 'INFO',
  WARNING = 'WARNING'
}

interface IPopup {
  open: boolean;
  message?: string;
  props?: any;
  type?: MODAL_TYPE | SNACKBAR_TYPE;
}

export interface IModalPopup extends IPopup {
  type?: MODAL_TYPE;
  disableClose: boolean;
}

export interface ISnackbarPopup extends IPopup {
  type?: SNACKBAR_TYPE;
  title?: string;
  messageComponent?: JSX.Element;
}

export interface IPopupsState {
  modal: IModalPopup;
  snackbar: ISnackbarPopup;
}

const initialState: IPopupsState = {
  modal: {
    open: false,
    type: undefined,
    props: null,
    disableClose: false,
    message: ''
  },
  snackbar: {
    open: false,
    type: undefined,
    props: null,
    message: '',
    title: '',
    messageComponent: undefined
  }
};

export const openModal: CaseReducer<
  IPopupsState,
  PayloadAction<Partial<IModalPopup>>
> = (state, action) => {
  state.modal = {
    type: action.payload.type,
    props: action.payload.props,
    message: action.payload.message,
    disableClose: false,
    open: true
  };
};

export const openSnackbar: CaseReducer<
  IPopupsState,
  PayloadAction<Partial<ISnackbarPopup>>
> = (state, action) => {
  state.snackbar = {
    type: action.payload.type,
    props: action.payload.props,
    message: action.payload.message,
    title: action.payload.title,
    messageComponent: action.payload.messageComponent,
    open: true
  };
};

export const closeModal: CaseReducer<IPopupsState> = (state) => {
  state.modal = initialState.modal;
};

export const closeSnackbar: CaseReducer<IPopupsState> = (state) => {
  state.snackbar = initialState.snackbar;
};

export const toggleModalClosing: CaseReducer<
  IPopupsState,
  PayloadAction<boolean>
> = (state, action) => {
  state.modal.disableClose = action.payload;
};

export const popupsSlice = createSlice({
  name: 'popups',
  initialState,
  reducers: {
    openModal,
    closeModal,
    openSnackbar,
    closeSnackbar,
    toggleModalClosing
  }
});

export const { actions: popupsActions, reducer: popupsReducer } = popupsSlice;
