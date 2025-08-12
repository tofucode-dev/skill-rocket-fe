import { FC } from 'react';
import { SharedFeatureCoachBoard } from '@skill-rocket-fe/shared/feature/coach-board';
import { GAME } from '@skill-rocket-fe/shared/types';

/* eslint-disable-next-line */
export interface CoachesFeatureValorantBoardProps {}

export const CoachesFeatureValorantBoard: FC<
  CoachesFeatureValorantBoardProps
> = () => {
  const BackgroundImage = `url('/assets/valorant-board-background.jpeg')`;
  return (
    <SharedFeatureCoachBoard
      backgroundImage={BackgroundImage}
      game={GAME.VALORANT}
      title={'Valorant coaches!'}
      description={'Find the best coach in Valorant to reach your dream rank!'}
    />
  );
};
