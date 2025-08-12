import { Route, Routes } from 'react-router-dom';
import { StudentFeatureDashboard } from '@skill-rocket-fe/student/feature/dashboard';
import { FC } from 'react';

/* eslint-disable-next-line */
export interface StudentFeatureRoutingProps {}

export const StudentFeatureRouting: FC<StudentFeatureRoutingProps> = () => {
  return (
    <Routes>
      <Route path='dashboard/*' element={<StudentFeatureDashboard />} />
    </Routes>
  );
};
