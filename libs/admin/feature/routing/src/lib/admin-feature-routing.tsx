import { FC } from 'react';
import { Route, Routes } from 'react-router-dom';
import { AdminFeatureDashboard } from '@skill-rocket-fe/admin/feature/dashboard';
import { AdminFeatureCoachProfile } from '@skill-rocket-fe/admin/feature/coach-profile';
import { AdminFeatureStudentProfile } from '@skill-rocket-fe/admin/feature/student-profile';

/* eslint-disable-next-line */
export interface AdminFeatureRoutingProps {}

export const AdminFeatureRouting: FC<AdminFeatureRoutingProps> = () => {
  return (
    <Routes>
      <Route path='dashboard/*' element={<AdminFeatureDashboard />} />
      <Route path='coach-profile/:id' element={<AdminFeatureCoachProfile />} />
      <Route
        path='student-profile/:id'
        element={<AdminFeatureStudentProfile />}
      />
    </Routes>
  );
};
