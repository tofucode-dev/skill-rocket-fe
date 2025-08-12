import styled from 'styled-components';
import React, { FC, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  getAllUsers,
  usersLoadingStatusSelector,
  usersSelector
} from '@skill-rocket-fe/admin/state';
import {
  CellConfig,
  Order,
  SharedUiTable
} from '@skill-rocket-fe/shared/ui/table';
import {
  IUser,
  IUserListItem,
  ROLE,
  STATUS
} from '@skill-rocket-fe/shared/types';
import { Box, IconButton, Typography } from '@mui/material';
import { enumToSelectOptions } from '@skill-rocket-fe/shared/utils';
import { DeleteIcon, EditIcon } from '@skill-rocket-fe/shared/ui/icons';
import { SharedUiSelect } from '@skill-rocket-fe/shared/ui/select';
import { useNavigate } from 'react-router-dom';
import { api } from '@skill-rocket-fe/shared/api';
import {
  MODAL_TYPE,
  popupsActions,
  SNACKBAR_TYPE
} from '@skill-rocket-fe/popups/state';
import { unwrapResult } from '@reduxjs/toolkit';

/* eslint-disable-next-line */
export interface AdminFeatureUsersProps {}

const StyledAdminFeatureUsers = styled.div`
  color: pink;
`;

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

const renderRoleCell = (role: string, userId: number) => {
  const [value, setValue] = useState<string>(role);
  const dispatch = useDispatch<any>();
  useEffect(() => {
    setValue(role);
  }, [role]);

  const handleRoleChange = (role: string) => {
    api.put('/admin/user/promote', { userId: userId, role: role }).then(
      () => {
        dispatch(getAllUsers())
          .then(unwrapResult)
          .then(() => {
            dispatch(
              popupsActions.openSnackbar({
                type: SNACKBAR_TYPE.SUCCESS,
                message: `User role changed successfully!`
              })
            );
          });
      },
      (error) => {
        dispatch(
          popupsActions.openSnackbar({
            type: SNACKBAR_TYPE.FAILURE,
            message: error?.message
          })
        );
      }
    );
    setValue(role);
  };

  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        '.StyledSharedUiSelect': { marginBottom: '0', height: '50px' }
      }}
    >
      <SharedUiSelect
        options={enumToSelectOptions(ROLE)}
        value={value}
        onChange={(status) => {
          handleRoleChange(status as string);
        }}
      />
    </Box>
  );
};

export const AdminFeatureUsers: FC<AdminFeatureUsersProps> = () => {
  const users = useSelector(usersSelector);
  const usersLoadingStatus = useSelector(usersLoadingStatusSelector);
  const navigate = useNavigate();
  const dispatch = useDispatch<any>();
  const [order, setOrder] = useState<Order>('desc');
  const [orderBy, setOrderBy] = useState('createdAt');

  useEffect(() => {
    dispatch(getAllUsers());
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

  const config: CellConfig<IUserListItem>[] = [
    {
      id: 'id',
      name: 'Id',
      propKey: 'userId',
      sortable: false
    },
    {
      id: 'email',
      name: 'Email',
      propKey: 'email',
      sortable: false
    },
    {
      id: 'username',
      name: 'Username',
      propKey: 'username',
      sortable: false
    },
    {
      id: 'name',
      name: 'Name',
      sortable: true,
      renderCell: (item) => (
        <NameCell lastname={item?.lastName} firstname={item?.firstName} />
      )
    },
    {
      id: 'role',
      name: 'Role',
      propKey: 'roles',
      sortable: true,
      renderCell: ({ roles, userId }) => renderRoleCell(roles?.[0], userId)
    },
    {
      id: 'button',
      name: '',
      propKey: undefined,
      sortable: false,
      renderCell: (item) => {
        return (
          <Box key={item?.userId}>
            {item?.roles?.includes(ROLE.USER) && (
              <IconButton
                onClick={() =>
                  navigate(`/admin/student-profile/${item?.userId}`)
                }
                sx={{ color: 'inherit' }}
              >
                <EditIcon />
              </IconButton>
            )}
            {item?.roles?.includes(ROLE.COACH) && (
              <IconButton
                onClick={() => navigate(`/admin/coach-profile/${item?.userId}`)}
                sx={{ color: 'inherit' }}
              >
                <EditIcon />
              </IconButton>
            )}
            <IconButton
              onClick={() =>
                handleDelete(item?.userId, item?.email, item?.username)
              }
              sx={{ color: 'inherit' }}
            >
              <DeleteIcon />
            </IconButton>
          </Box>
        );
      }
    }
  ];

  const handleRequestSort = (
    event: React.MouseEvent<unknown, MouseEvent>,
    property: any
  ) => {
    const isAsc = orderBy === property && order === 'asc';
    setOrder(isAsc ? 'desc' : 'asc');
    setOrderBy(property);
  };

  return (
    <StyledAdminFeatureUsers>
      {usersLoadingStatus === STATUS.SUCCESS && (
        <SharedUiTable
          config={config}
          data={users ?? []}
          onSortingChange={handleRequestSort}
          order={order}
          orderBy={orderBy}
        />
      )}
    </StyledAdminFeatureUsers>
  );
};
