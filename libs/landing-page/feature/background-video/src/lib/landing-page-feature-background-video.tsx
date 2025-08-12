import styled from 'styled-components';
import { FC } from 'react';
import { GAME_SELECT_SECTION_HEIGHT } from '@skill-rocket-fe/shared/constants';
import { SharedUiVideo } from '@skill-rocket-fe/shared/ui/video';
import { useSelector } from 'react-redux';
import { selectedGameSelector } from '@skill-rocket-fe/navigation/state';
import { GAME, GAMES_MAP } from '@skill-rocket-fe/shared/types';

const StyledVideo = styled(SharedUiVideo)`
  width: 100%;
  height: auto;
  object-fit: initial;
  opacity: 0.5;
  margin-top: -15%;
`;

const Shadow = styled.div`
  height: ${GAME_SELECT_SECTION_HEIGHT};
  width: 100%;
  position: absolute;
  box-shadow: ${({ theme }) =>
    `0 0 20px 20px ${theme.palette.background.default} inset`};
  top: 0;
`;

const BackgroundVideo = styled.div`
  height: ${GAME_SELECT_SECTION_HEIGHT};
  overflow: hidden;
`;

export const LandingPageFeatureBackgroundVideo: FC = () => {
  const selectedGame: GAME = useSelector(selectedGameSelector);
  return (
    <BackgroundVideo>
      <StyledVideo src={GAMES_MAP[selectedGame].background} />
      <Shadow />
    </BackgroundVideo>
  );
};
