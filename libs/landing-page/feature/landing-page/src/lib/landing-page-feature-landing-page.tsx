import styled from 'styled-components';
import { GAME, ICommonProps } from '@skill-rocket-fe/shared/types';
import { FC } from 'react';
import { LandingPageFeatureBackgroundVideo } from '@skill-rocket-fe/landing-page/feature/background-video';
import { LandingPageFeatureFeaturedCoachesSection } from '@skill-rocket-fe/landing-page/feature/featured-coaches-section';
import { LandingPageFeatureGameSelectSection } from '@skill-rocket-fe/landing-page/feature/game-select-section';
import { useDispatch, useSelector } from 'react-redux';
import {
  navigationActions,
  selectedGameSelector
} from '@skill-rocket-fe/navigation/state';
import { LandingPageFeatureHowItWorks } from '@skill-rocket-fe/landing-page/feature/how-it-works';
import { LandingPageFeatureDescriptionSection } from '@skill-rocket-fe/landing-page/feature/description-section';

/* eslint-disable-next-line */
export interface LandingPageFeatureLandingPage extends ICommonProps {}

const StyledLandingPage = styled.div`
  position: relative;
  height: 100%;
`;
const ContentWrapper = styled.div`
  position: absolute;
  top: 0;
  width: 100%;
  z-index: 100;
`;

const Content = styled.div`
  height: 100%;
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  z-index: 100;
  padding: 0 2rem;
`;

export const LandingPageFeatureLandingPage: FC<
  LandingPageFeatureLandingPage
> = () => {
  const dispatch = useDispatch<any>();
  const selectedGame: GAME = useSelector(selectedGameSelector);
  const handleGameSelect = (game: GAME) => {
    dispatch(navigationActions.setSelectedGame(game));
  };

  return (
    <StyledLandingPage>
      <ContentWrapper>
        <Content>
          <LandingPageFeatureGameSelectSection
            selectedGame={selectedGame}
            onGameChange={handleGameSelect}
          />
          <LandingPageFeatureFeaturedCoachesSection />
          <LandingPageFeatureHowItWorks />
          <LandingPageFeatureDescriptionSection />
        </Content>
      </ContentWrapper>
      <LandingPageFeatureBackgroundVideo />
    </StyledLandingPage>
  );
};
