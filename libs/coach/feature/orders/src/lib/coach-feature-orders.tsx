import styled from 'styled-components';
import {
  CellConfig,
  Order,
  SharedUiTable
} from '@skill-rocket-fe/shared/ui/table';
import React, { FC, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  ICoachReservation,
  RESERVATION_STATUS,
  STATUS
} from '@skill-rocket-fe/shared/types';
import { Box, IconButton, Typography } from '@mui/material';
import { getEmojiFlag } from 'countries-list';
import { useDispatch, useSelector } from 'react-redux';
import {
  coachReservationsLoadingStatusSelector,
  coachReservationsSelector,
  getCoachReservations
} from '@skill-rocket-fe/coach/state';
import { fontWhite } from '@skill-rocket-fe/shared/theme';
import { CancelIcon } from '@skill-rocket-fe/shared/ui/icons';
import { SharedUiSelect } from '@skill-rocket-fe/shared/ui/select';
import { enumToSelectOptions } from '@skill-rocket-fe/shared/utils';

const StyledCoachFeatureOrders = styled.div``;

const StyledSelect = styled(SharedUiSelect)``;

const getEmojiFlagWithExceptions = (language: string) => {
  if (language === 'EN') {
    return getEmojiFlag('GB');
  } else {
    return getEmojiFlag(language);
  }
};

export const CoachFeatureOrders: FC = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch<any>();
  const [order, setOrder] = useState<Order>('desc');
  const [orderBy, setOrderBy] = useState('createdAt');
  const reservations = useSelector(coachReservationsSelector);
  const reservationsLoadingStatus = useSelector(
    coachReservationsLoadingStatusSelector
  );

  useEffect(() => {
    dispatch(getCoachReservations());
  }, []);

  const handleCancel = (id: number) => {
    window.prompt(`cancel ${id}`);
  };

  const config: CellConfig<ICoachReservation>[] = [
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
      sortable: true,
      renderCell: (item) => {
        const [value, setValue] = useState<string>(item.status);
        return (
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              '.StyledSharedUiSelect': { marginBottom: '0', height: '50px' }
            }}
          >
            <StyledSelect
              options={enumToSelectOptions(RESERVATION_STATUS).filter(
                (status) => status.value !== RESERVATION_STATUS.CANCELED
              )}
              value={value}
              onChange={(status) => {
                setValue(status as string);
              }}
            />
          </Box>
        );
      }
    },
    {
      id: 'studentName',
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
    <StyledCoachFeatureOrders>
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
    </StyledCoachFeatureOrders>
  );
};
