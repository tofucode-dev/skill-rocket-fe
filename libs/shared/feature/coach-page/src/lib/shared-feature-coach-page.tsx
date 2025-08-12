import styled from 'styled-components';
import { FC, useMemo, useState } from 'react';
import {
  ICoachPage,
  ICoachSpot,
  ISelectedCoachSpot,
  ROLE
} from '@skill-rocket-fe/shared/types';
import { SharedUiCoachCard } from '@skill-rocket-fe/shared/ui/coach-card';
import { SharedFeatureBookingCalendar } from '@skill-rocket-fe/shared/feature/booking-calendar';
import { SharedUiTextEditor } from '@skill-rocket-fe/shared/ui/text-editor';
import { useTranslation } from 'react-i18next';
import { Typography } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { userSelector } from '@skill-rocket-fe/user/state';
import { useNavigate } from 'react-router-dom';
import { sortBy } from 'lodash';
import {
  MODAL_TYPE,
  popupsActions,
  SNACKBAR_TYPE
} from '@skill-rocket-fe/popups/state';

/* eslint-disable-next-line */
export interface SharedFeatureCoachPageProps {
  coachPageData: ICoachPage;
  backgroundImage?: string;
}

const StyledSharedFeatureCoachPage = styled.div<{ backgroundImage?: string }>`
  padding: 4%;
  display: grid;
  position: relative;
  justify-content: center;
  flex-direction: column;
  gap: 1rem 2rem;
  grid-template-columns: 1fr minmax(600px, 1fr);
  grid-template-rows: auto auto;
  grid-template-areas:
    'card about-me'
    'calendar about-me';

  @media (max-width: 1440px) {
    grid-template-columns: 1fr;
    grid-template-rows: auto auto auto;
    grid-template-areas:
      'card'
      'about-me'
      'calendar';
  }

  &::after {
    background-image: ${({ backgroundImage }) => backgroundImage};
    position: absolute;
    content: '';
    width: 100%;
    height: 100%;
    opacity: 0.2;
    top: 0;
    right: 0;
    background-position: center;
    background-repeat: no-repeat;
    background-attachment: fixed;
    z-index: -1;
  }
`;

const Card = styled.div`
  grid-area: card;
`;

const Calendar = styled.div`
  grid-area: calendar;
`;

const AboutMe = styled.div`
  display: flex;
  flex-direction: column;
  grid-area: about-me;
  height: 100%;
`;

const StyledReadOnlyTextEditor = styled(SharedUiTextEditor)`
  height: 100%;
`;

export const SharedFeatureCoachPage: FC<SharedFeatureCoachPageProps> = ({
  coachPageData,
  backgroundImage
}) => {
  const [selectedSpots, setSelectedSpots] = useState<ISelectedCoachSpot[]>([]);
  const { t } = useTranslation();
  const user = useSelector(userSelector);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleBookSuccess = (res: any) => {
    setSelectedSpots([]);
    dispatch(popupsActions.closeModal());
    dispatch(
      popupsActions.openSnackbar({
        type: SNACKBAR_TYPE.SUCCESS,
        message: `You have successfully booked coaching, Check your orders on the dashboard!`
      })
    );
  };
  const handleBookError = (error: any) => {
    dispatch(
      popupsActions.openSnackbar({
        type: SNACKBAR_TYPE.FAILURE,
        message: `${error?.message ?? 'Something went wrong!'}`
      })
    );
  };

  const handleBook = () => {
    if (user && user.roles.includes(ROLE.USER)) {
      dispatch(
        popupsActions.openModal({
          type: MODAL_TYPE.CONFIRM_BOOKING,
          props: {
            coachId: coachPageData.coachId,
            coachPageId: coachPageData.coachPageId,
            spots: selectedSpots,
            onSuccess: handleBookSuccess,
            onError: handleBookError
          }
        })
      );
    } else {
      navigate('/login');
    }
  };

  const sortedSpots: ICoachSpot[] = useMemo(() => {
    return coachPageData.spots.map((spot) => ({
      ...spot,
      hours: sortBy(spot.hours, [
        (i) => {
          return +i.value.split(':')[0];
        }
      ])
    }));
  }, [coachPageData]);

  return (
    <StyledSharedFeatureCoachPage backgroundImage={backgroundImage}>
      <Card>
        <Typography
          sx={{ marginBottom: '1rem', fontWeight: 600 }}
          variant={'h5'}
        >
          Coach
        </Typography>
        <SharedUiCoachCard
          coachCardInfo={coachPageData}
          disableOnHover
          showBorder
        />
      </Card>
      <Calendar>
        <Typography
          sx={{ marginBottom: '1rem', fontWeight: 600 }}
          variant={'h5'}
        >
          Calendar
        </Typography>
        <SharedFeatureBookingCalendar
          disableBookButton={selectedSpots.length === 0}
          showBookButton
          onBookClick={handleBook}
          selectedSpots={selectedSpots}
          availableSpots={sortedSpots}
          onSpotsChange={setSelectedSpots}
        />
      </Calendar>
      <AboutMe>
        <Typography
          sx={{ marginBottom: '1rem', fontWeight: 600 }}
          variant={'h5'}
        >
          About me
        </Typography>
        <StyledReadOnlyTextEditor
          readonly
          value={
            coachPageData?.description
              ? JSON.parse(coachPageData?.description)
              : [
                  {
                    type: 'paragraph',
                    children: [{ text: ' ' }]
                  }
                ]
          }
        />
      </AboutMe>
    </StyledSharedFeatureCoachPage>
  );
};
