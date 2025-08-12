import styled from 'styled-components';
import { SharedUiCoachCard } from '@skill-rocket-fe/shared/ui/coach-card';
import { FC, useEffect } from 'react';
import { STATUS } from '@skill-rocket-fe/shared/types';
import { Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import {
  featuredCoachesLoadingStatusSelector,
  featuredCoachesSelector,
  getFeaturedCoachesByGame
} from '@skill-rocket-fe/coaches/state';
import { selectedGameSelector } from '@skill-rocket-fe/navigation/state';

/* eslint-disable-next-line */
export interface LandingPageFeatureFeaturedCoachesSectionProps {}

const StyledLandingPageFeatureFeaturedCoachesSection = styled.div`
  width: 100%;
  padding: 1rem 3rem 2rem 3rem;
  display: flex;
  flex-direction: column;
`;

const Coaches = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 2rem;
`;

export const LandingPageFeatureFeaturedCoachesSection: FC<
  LandingPageFeatureFeaturedCoachesSectionProps
> = () => {
  const { t } = useTranslation();
  const featuredCoaches = useSelector(featuredCoachesSelector);
  const featuredCoachesLoadingStatus = useSelector(
    featuredCoachesLoadingStatusSelector
  );
  const selectedGame = useSelector(selectedGameSelector);
  const dispatch = useDispatch<any>();

  useEffect(() => {
    dispatch(getFeaturedCoachesByGame(selectedGame));
  }, [selectedGame]);

  return (
    <StyledLandingPageFeatureFeaturedCoachesSection>
      <Typography
        sx={{ alignSelf: 'center', marginBottom: '2rem' }}
        variant={'h4'}
      >
        {t('landingPage.featuredCoaches')}
      </Typography>
      <Coaches>
        {featuredCoachesLoadingStatus !== STATUS.ONGOING ? (
          featuredCoaches?.map((coachInfo, key) => (
            <SharedUiCoachCard
              key={key}
              coachCardInfo={coachInfo}
              cardWidth={'-webkit-fill-available'}
            />
          ))
        ) : (
          <div style={{ height: '630px', width: '100%' }}>loading</div>
        )}
      </Coaches>
    </StyledLandingPageFeatureFeaturedCoachesSection>
  );
};
