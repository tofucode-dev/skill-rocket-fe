import { NavigationFeatureAppBar } from '@skill-rocket-fe/navigation/feature/app-bar';
import { Route, Routes } from 'react-router-dom';
import { LandingPageFeatureLandingPage } from '@skill-rocket-fe/landing-page/feature/landing-page';
import { AuthFeatureLogin } from '@skill-rocket-fe/auth/feature/login';
import { AuthFeatureRegister } from '@skill-rocket-fe/auth/feature/register';
import { store } from '../state/state';
import { useEffect, useState } from 'react';
import { loadUserFromToken } from '@skill-rocket-fe/auth/state';
import styled from 'styled-components';
import { useDispatch, useSelector } from 'react-redux';

import { ROLE } from '@skill-rocket-fe/shared/types';
import {
  useAuthUtils,
  useLocalStorageUtils
} from '@skill-rocket-fe/shared/hooks';
import { CoachFeatureRouting } from '@skill-rocket-fe/coach/feature/routing';
import { CoachesFeatureRouting } from '@skill-rocket-fe/coaches/feature/routing';
import { StudentFeatureRouting } from '@skill-rocket-fe/student/feature/routing';
import { StyledSharedFeatureProtectedRoute } from '@skill-rocket-fe/shared/feature/protected-route';
import { userSelector } from '@skill-rocket-fe/user/state';
import { PopupsFeatureModal } from '@skill-rocket-fe/popups/feature/modal';
import { PopupsFeatureSnackbar } from '@skill-rocket-fe/popups/feature/snackbar';
import { AdminFeatureRouting } from '@skill-rocket-fe/admin/feature/routing';
const StyledApp = styled.div`
  max-width: 1920px;
  width: 100%;
  height: 100%;
`;

export type AppDispatch = typeof store.dispatch;

export function App() {
  const [mounted, setMounted] = useState(false);
  const dispatch: AppDispatch = useDispatch();
  const localStorageUtils = useLocalStorageUtils();
  const authUtils = useAuthUtils();
  const user = useSelector(userSelector);

  useEffect(() => {
    dispatch(loadUserFromToken({ localStorageUtils, authUtils }))
      .unwrap()
      .then(() => {
        setMounted(true);
      });
  }, []);

  return mounted ? (
    <>
      <StyledApp>
        <PopupsFeatureModal />
        <PopupsFeatureSnackbar />
        <NavigationFeatureAppBar />
        <Routes>
          <Route path='/*' element={<LandingPageFeatureLandingPage />} />
          <Route path='login' element={<AuthFeatureLogin />} />
          <Route path='register' element={<AuthFeatureRegister />} />
          <Route
            path='admin/*'
            element={
              <StyledSharedFeatureProtectedRoute
                isAllowed={!!user?.roles.includes(ROLE.ADMIN)}
              >
                <AdminFeatureRouting />
              </StyledSharedFeatureProtectedRoute>
            }
          />
          <Route
            path='coach/*'
            element={
              <StyledSharedFeatureProtectedRoute
                isAllowed={!!user?.roles.includes(ROLE.COACH)}
              >
                <CoachFeatureRouting />
              </StyledSharedFeatureProtectedRoute>
            }
          />
          <Route
            path='student/*'
            element={
              <StyledSharedFeatureProtectedRoute
                isAllowed={!!user?.roles.includes(ROLE.USER)}
              >
                <StudentFeatureRouting />
              </StyledSharedFeatureProtectedRoute>
            }
          />
          <Route path='coaches/*' element={<CoachesFeatureRouting />} />
        </Routes>
      </StyledApp>
    </>
  ) : (
    <div />
  );
}

export default App;
