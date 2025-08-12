import React, { FC, ReactNode } from 'react';

import styled from 'styled-components';
import {
  CloseIcon,
  ErrorIcon,
  InfoIcon,
  SuccessIcon,
  WarningIcon
} from './snackbar-icons';
import { Alert, AlertTitle, IconButton, Snackbar } from '@mui/material';
import { backgroundPaper } from '@skill-rocket-fe/shared/theme';

/* eslint-disable-next-line */
export interface SharedUiSnackbarProps {
  open: boolean;
  handleClose: () => void;
  hideDuration?: number;
  anchorOrigin?: any;
  className?: any;
  severity: 'error' | 'info' | 'success' | 'warning';
  variant?: 'standard';
  title?: string;
  message?: string;
  hideAutomatically?: boolean;
  messageComponent?: ReactNode;
}

const StyledSharedUiSnackbar = styled.div`
  color: pink;
`;

const StyledSnackbar = styled(Snackbar)`
  margin-bottom: 1.2rem;
`;

const StyledIconButton = styled(IconButton)`
  &:hover {
    background: none;
    cursor: pointer;
  }
`;

const StyledAlertTitle = styled(AlertTitle)`
  font-size: 14px;
  font-weight: 500;
  margin-top: 0;
`;

export const SharedUiSnackbar: FC<SharedUiSnackbarProps> = ({
  open,
  handleClose,
  hideDuration = 6000,
  anchorOrigin = { vertical: 'bottom', horizontal: 'center' },
  className,
  severity,
  variant = 'standard',
  title,
  message,
  hideAutomatically = true,
  messageComponent
}) => {
  const getAlertIcon = (): ReactNode => {
    switch (severity) {
      case 'error':
        return <ErrorIcon />;
      case 'info':
        return <InfoIcon />;
      case 'success':
        return <SuccessIcon />;
      case 'warning':
        return <WarningIcon />;
    }
  };

  const onClose = () => {
    handleClose && handleClose();
  };
  return (
    <StyledSharedUiSnackbar>
      <StyledSnackbar
        className={className}
        anchorOrigin={anchorOrigin}
        open={open}
        autoHideDuration={hideAutomatically ? hideDuration : null}
        onClose={onClose}
      >
        <Alert
          sx={{
            backgroundColor: backgroundPaper,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
          severity={severity}
          variant={variant}
          icon={getAlertIcon()}
          action={
            <StyledIconButton
              disableRipple
              disableFocusRipple
              onClick={onClose}
              size='small'
            >
              <CloseIcon />
            </StyledIconButton>
          }
        >
          {title && <StyledAlertTitle>{title}</StyledAlertTitle>}
          {message || messageComponent}
        </Alert>
      </StyledSnackbar>
    </StyledSharedUiSnackbar>
  );
};
