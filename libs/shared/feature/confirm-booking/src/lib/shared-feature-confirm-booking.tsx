import styled from 'styled-components';
import React, { FC, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { modalPropsSelector } from '@skill-rocket-fe/popups/state';
import { unwrapResult } from '@reduxjs/toolkit';
import { SharedUiButton } from '@skill-rocket-fe/shared/ui/button';
import { api } from '@skill-rocket-fe/shared/api';
import dayjs from 'dayjs';
import { getCoachPageById } from '@skill-rocket-fe/coaches/state';
import { success } from '@skill-rocket-fe/shared/theme';

/* eslint-disable-next-line */
export interface SharedFeatureConfirmBookingProps {}

const StyledSharedFeatureConfirmBooking = styled.div`
  padding: 2rem 2rem 2rem 2rem;
  display: flex;
  justify-content: center;
  align-items: center;
  min-width: 500px;
`;

const Content = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
`;
const Title = styled.div`
  font-size: 24px;
  font-weight: 500;
  margin-bottom: 1rem;
`;
const Description = styled.div`
  font-size: 14px;
  margin-bottom: 1rem;
`;

const Buttons = styled.div`
  margin-top: auto;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  height: 50px;
  width: 100%;
`;

const Spot = styled.li`
  font-weight: 500;
  color: ${success};
`;

const Spots = styled.ul``;

export const SharedFeatureConfirmBooking: FC<
  SharedFeatureConfirmBookingProps
> = () => {
  const { spots, coachId, coachPageId, onSuccess, onError } =
    useSelector(modalPropsSelector);
  const [loading, setLoading] = useState<boolean>(false);
  const dispatch = useDispatch<any>();

  const onConfirm = () => {
    setLoading(true);
    api
      .post('/reservations/create', {
        coachId: coachId,
        spotHoursId: spots.map((spot: any) => spot.id)
      })
      .then((res) => {
        dispatch(getCoachPageById(coachPageId))
          .then(unwrapResult)
          .then(() => {
            setLoading(false);
            onSuccess();
          });
      })
      .catch((error) => {
        setLoading(false);
        onError(error);
      });
  };

  return (
    <StyledSharedFeatureConfirmBooking>
      <Content>
        <Title>Confirm your booking!</Title>
        <Description>
          Your chosen spots:
          <Spots>
            {spots.map((spot: any, key: number) => (
              <Spot key={key}>
                {dayjs(spot.day)
                  .hour(spot.hour.split(':')[0])
                  .minute(0)
                  .format('DD/MM/YYYY HH:mm')}
              </Spot>
            ))}
          </Spots>
        </Description>
        <Buttons>
          <SharedUiButton
            height={'50px'}
            disabled={loading}
            label={'Confirm'}
            onClick={onConfirm}
            color={'secondary'}
            variant={'contained'}
          />
        </Buttons>
      </Content>
    </StyledSharedFeatureConfirmBooking>
  );
};
