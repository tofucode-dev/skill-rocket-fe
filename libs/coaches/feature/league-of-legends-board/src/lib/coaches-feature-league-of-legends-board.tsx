import { FC } from 'react';
import { GAME } from '@skill-rocket-fe/shared/types';
import { SharedFeatureCoachBoard } from '@skill-rocket-fe/shared/feature/coach-board';

/* eslint-disable-next-line */
export interface CoachesFeatureLeagueOfLegendsBoardProps {}

export const CoachesFeatureLeagueOfLegendsBoard: FC<
  CoachesFeatureLeagueOfLegendsBoardProps
> = () => {
  const BackgroundImage = `url('/assets/lol-board-background.jpeg')`;
  return (
    <SharedFeatureCoachBoard
      backgroundImage={BackgroundImage}
      game={GAME.LEAGUE_OF_LEGENDS}
      title={'League of Legends coaches!'}
      description={
        'Find the best coach in League of Legends to reach your dream division!'
      }
    />
  );
};
