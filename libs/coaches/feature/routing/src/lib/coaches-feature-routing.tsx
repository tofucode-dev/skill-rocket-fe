import { FC } from 'react';
import { Route, Routes } from 'react-router-dom';
import { CoachesFeatureLeagueOfLegendsBoard } from '@skill-rocket-fe/coaches/feature/league-of-legends-board';
import { CoachesFeatureValorantBoard } from '@skill-rocket-fe/coaches/feature/valorant-board';
import { CoachesFeatureLeagueOfLegendsCoach } from '@skill-rocket-fe/coaches/feature/league-of-legends-coach';
import { CoachesFeatureValorantCoach } from '@skill-rocket-fe/coaches/feature/valorant-coach';

export const CoachesFeatureRouting: FC = () => {
  return (
    <Routes>
      <Route
        path='league-of-legends/:id'
        element={<CoachesFeatureLeagueOfLegendsCoach />}
      />
      <Route
        path='league-of-legends'
        element={<CoachesFeatureLeagueOfLegendsBoard />}
      />
      <Route path='valorant' element={<CoachesFeatureValorantBoard />} />
      <Route path='valorant/:id' element={<CoachesFeatureValorantCoach />} />
    </Routes>
  );
};
