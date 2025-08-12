import styled from 'styled-components';
import {
  CellConfig,
  Order,
  SharedUiTable
} from '@skill-rocket-fe/shared/ui/table';
import React, { FC, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  IStudentReservation,
  RESERVATION_STATUS,
  STATUS
} from '@skill-rocket-fe/shared/types';
import { Box, IconButton, Typography } from '@mui/material';
import { getEmojiFlag } from 'countries-list';
import { useDispatch, useSelector } from 'react-redux';
import {
  getStudentReservations,
  studentReservationsLoadingStatusSelector,
  studentReservationsSelector
} from '@skill-rocket-fe/student/state';
import { fontWhite } from '@skill-rocket-fe/shared/theme';
import { CancelIcon } from '@skill-rocket-fe/shared/ui/icons';

const StyledStudentFeatureOrders = styled.div``;

const getEmojiFlagWithExceptions = (language: string) => {
  if (language === 'EN') {
    return getEmojiFlag('GB');
  } else {
    return getEmojiFlag(language);
  }
};

export const StudentFeatureOrders: FC = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch<any>();
  const [order, setOrder] = useState<Order>('desc');
  const [orderBy, setOrderBy] = useState('createdAt');
  const reservations = useSelector(studentReservationsSelector);
  const reservationsLoadingStatus = useSelector(
    studentReservationsLoadingStatusSelector
  );

  useEffect(() => {
    dispatch(getStudentReservations());
  }, []);

  const handleCancel = (id: number) => {
    window.prompt(`cancel ${id}`);
  };

  const config: CellConfig<IStudentReservation>[] = [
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
      sortable: true,
      renderCell: (item) => {
        return <Box sx={{ whiteSpace: 'normal' }}>{item.date}</Box>;
      }
    },
    {
      id: 'status',
      name: 'Status',
      propKey: 'status',
      sortable: true
    },
    {
      id: 'coachName',
      name: 'Name',
      sortable: true,
      renderCell: (item) => {
        return (
          <Typography variant='body2'>
            {item.firstname} {item.lastname}
          </Typography>
        );
      }
    },
    {
      id: 'nickname',
      name: 'Nickname',
      propKey: 'nickname',
      sortable: false
    },
    {
      id: 'price',
      name: 'Price',
      propKey: 'price',
      sortable: false,
      renderCell: (item) => {
        return <Typography variant='body2'>{item.price}€</Typography>;
      }
    },
    {
      id: 'discord',
      name: 'Discord',
      propKey: 'discord',
      sortable: false
    },
    {
      id: 'languages',
      name: 'Languages',
      sortable: false,
      renderCell: (item) => {
        return (
          <Box sx={{ display: 'flex', color: fontWhite }}>
            {item.languages.map((language, key) => {
              return (
                <div key={key}>{getEmojiFlagWithExceptions(language)}</div>
              );
            })}
          </Box>
        );
      }
    },
    {
      id: 'button',
      name: '',
      sortable: false,
      renderCell: (item) => {
        return (
          <Box>
            {(item.status === RESERVATION_STATUS.PENDING ||
              item.status === RESERVATION_STATUS.ACCEPTED) && (
              <IconButton
                onClick={() => handleCancel(item.id)}
                sx={{ color: 'inherit' }}
              >
                <CancelIcon />
              </IconButton>
            )}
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
    <StyledStudentFeatureOrders>
      {reservationsLoadingStatus !== STATUS.ONGOING ? (
        <SharedUiTable
          config={config}
          data={reservations ?? []}
          onSortingChange={handleRequestSort}
          order={order}
          orderBy={orderBy}
        />
      ) : (
        <div>Loader</div>
      )}
    </StyledStudentFeatureOrders>
  );
};
