import styled from 'styled-components';
import { FC, useState, useEffect } from 'react';

import {
  CellConfig,
  Order,
  SharedUiTable
} from '@skill-rocket-fe/shared/ui/table';
import {
  IUser,
  IUserListItem,
  ROLE,
  IReservationListItem,
  STATUS
} from '@skill-rocket-fe/shared/types';
import { useDispatch, useSelector } from 'react-redux';
import {
  getAllReservations,
  getAllUsers,
  usersLoadingStatusSelector,
  usersSelector,
  reservationsSelector,
  reservationsLoadingStatusSelector
} from '@skill-rocket-fe/admin/state';
import {
  MODAL_TYPE,
  popupsActions,
  SNACKBAR_TYPE
} from '@skill-rocket-fe/popups/state';
import { Box, IconButton, Typography } from '@mui/material';
import {
  CancelIcon,
  DeleteIcon,
  EditIcon
} from '@skill-rocket-fe/shared/ui/icons';
import { unwrapResult } from '@reduxjs/toolkit';

/* eslint-disable-next-line */
export interface AdminFeatureOrdersProps {}

const StyledAdminFeatureOrders = styled.div``;

const NameCell: FC<{ firstname?: string; lastname?: string }> = ({
  firstname,
  lastname
}) => {
  return (
    <Typography variant='body2'>
      {firstname} {lastname}
    </Typography>
  );
};

export const AdminFeatureOrders: FC<AdminFeatureOrdersProps> = () => {
  const dispatch = useDispatch<any>();
  const reservations = useSelector(reservationsSelector);
  const reservationsLoadingStatus = useSelector(
    reservationsLoadingStatusSelector
  );

  useEffect(() => {
    dispatch(getAllReservations());
  }, []);

  const handleDelete = (id: number, email: string, username: string) => {
    dispatch(
      popupsActions.openModal({
        type: MODAL_TYPE.DELETE_USER,
        props: {
          email: email,
          id: id,
          username: username,
          onSuccess: () => {
            dispatch(getAllUsers())
              .then(unwrapResult)
              .then(() => {
                dispatch(popupsActions.closeModal());
                dispatch(
                  popupsActions.openSnackbar({
                    type: SNACKBAR_TYPE.SUCCESS,
                    message: `User deleted successfully!`
                  })
                );
              });
          },
          onError: (error: any) => {
            dispatch(
              popupsActions.openSnackbar({
                type: SNACKBAR_TYPE.FAILURE,
                message: error?.message
              })
            );
          }
        }
      })
    );
  };

  const config: CellConfig<IReservationListItem>[] = [
    {
      id: 'id',
      name: 'Id',
      propKey: 'id',
      sortable: false
    },
    {
      id: 'date',
      name: 'Date',
      propKey: 'date',
      sortable: false
    },
    {
      id: 'status',
      name: 'Status',
      propKey: 'status',
      sortable: false
    },
    {
      id: 'student',
      name: 'Student',
      sortable: true,
      renderCell: (item) => <NameCell lastname={item?.student?.email} />
    },
    {
      id: 'student_name',
      name: 'Student Username',
      sortable: true,
      renderCell: (item) => <NameCell lastname={item?.student?.username} />
    },
    {
      id: 'coach',
      name: 'Coach',
      propKey: 'coach',
      sortable: true,
      renderCell: (item) => <NameCell lastname={item?.coach?.email} />
    },
    {
      id: 'coach',
      name: 'Coach Username',
      sortable: true,
      renderCell: (item) => <NameCell lastname={item?.coach?.username} />
    },
    {
      id: 'button',
      name: '',
      propKey: undefined,
      sortable: false,
      renderCell: (item) => {
        return (
          <Box key={item?.id}>
            <IconButton
              onClick={() => {
                console.log('delete');
              }}
              sx={{ color: 'inherit' }}
            >
              <CancelIcon />
            </IconButton>
          </Box>
        );
      }
    }
  ];

  return (
    <StyledAdminFeatureOrders>
      {reservationsLoadingStatus === STATUS.SUCCESS && (
        <SharedUiTable
          config={config}
          data={reservations ?? []}
          // onSortingChange={handleRequestSort}
          // order={order}
          // orderBy={orderBy}
        />
      )}
    </StyledAdminFeatureOrders>
  );
};
