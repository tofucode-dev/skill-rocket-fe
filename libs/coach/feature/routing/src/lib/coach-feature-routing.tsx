import { FC } from 'react';
import { Route, Routes } from 'react-router-dom';
import { CoachFeatureDashboard } from '@skill-rocket-fe/coach/feature/dashboard';

/* eslint-disable-next-line */
export interface CoachFeatureRoutingProps {}

export const CoachFeatureRouting: FC<CoachFeatureRoutingProps> = () => {
  return (
    <Routes>
      <Route path='dashboard/*' element={<CoachFeatureDashboard />} />
    </Routes>
  );
};
