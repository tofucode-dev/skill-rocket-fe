import React, { FC } from 'react';

import { useDispatch, useSelector } from 'react-redux';
import {
  popupsActions,
  SNACKBAR_TYPE,
  snackbarMessageComponentSelector,
  snackbarMessageSelector,
  snackbarOpenSelector,
  snackbarTitleSelector,
  snackbarTypeSelector
} from '@skill-rocket-fe/popups/state';
import { SharedUiSnackbar } from '@skill-rocket-fe/shared/ui/snackbar';

export const PopupsFeatureSnackbar: FC = () => {
  const dispatch = useDispatch();

  const open: boolean = useSelector(snackbarOpenSelector);
  const type: SNACKBAR_TYPE = useSelector(snackbarTypeSelector);
  const message = useSelector(snackbarMessageSelector);
  const messageComponent = useSelector(snackbarMessageComponentSelector);
  const title = useSelector(snackbarTitleSelector);
  const closeSnackbar = () => dispatch(popupsActions.closeSnackbar());
  switch (type) {
    case SNACKBAR_TYPE.FAILURE:
      return (
        <SharedUiSnackbar
          handleClose={closeSnackbar}
          open={open}
          severity={'error'}
          title={title}
          message={message}
          messageComponent={messageComponent}
          hideAutomatically={false}
        />
      );
    case SNACKBAR_TYPE.SUCCESS:
      return (
        <SharedUiSnackbar
          handleClose={closeSnackbar}
          open={open}
          title={title}
          severity={'success'}
          message={message}
          messageComponent={messageComponent}
        />
      );
    case SNACKBAR_TYPE.INFO:
      return (
        <SharedUiSnackbar
          handleClose={closeSnackbar}
          open={open}
          title={title}
          severity={'info'}
          message={message}
          messageComponent={messageComponent}
        />
      );
    case SNACKBAR_TYPE.WARNING:
      return (
        <SharedUiSnackbar
          handleClose={closeSnackbar}
          open={open}
          title={title}
          severity={'warning'}
          message={message}
          messageComponent={messageComponent}
        />
      );
    default:
      return <span />;
  }
};
