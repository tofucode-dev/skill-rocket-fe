import React, { FC } from 'react';

import { useDispatch, useSelector } from 'react-redux';
import {
  MODAL_TYPE,
  modalOpenSelector,
  modalPropsSelector,
  modalTypeSelector,
  popupsActions
} from '@skill-rocket-fe/popups/state';
import { Dialog } from '@mui/material';
import { SharedFeatureConfirmBooking } from '@skill-rocket-fe/shared/feature/confirm-booking';
import { SharedFeatureDeleteUser } from '@skill-rocket-fe/shared/feature/delete-user';

export const MODAL_TYPE_MAP = {
  [MODAL_TYPE.DELETE_USER]: {
    content: <div>Delete</div>
  },
  [MODAL_TYPE.CONFIRM_BOOKING]: {
    content: <SharedFeatureConfirmBooking />
  },
  [MODAL_TYPE.DELETE_USER]: {
    content: <SharedFeatureDeleteUser />
  }
};

export type ModalOnCancelReason = 'escapeKeyDown' | 'backdropClick';

export const PopupsFeatureModal: FC = () => {
  const dispatch = useDispatch();

  const open: boolean = useSelector(modalOpenSelector);
  const modalType: MODAL_TYPE = useSelector(modalTypeSelector);
  const modalProps = useSelector(modalPropsSelector);

  const closeModal = () => dispatch(popupsActions.closeModal());
  const { onClose = closeModal, ...rest } = modalProps ?? {};

  return (
    <Dialog
      open={open}
      onClose={onClose}
      aria-labelledby='alert-dialog-title'
      aria-describedby='alert-dialog-description'
      maxWidth='lg'
      {...rest}
    >
      {modalType && MODAL_TYPE_MAP[modalType].content}
    </Dialog>
  );
};
