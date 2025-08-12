import { FC } from 'react';
import { Navigate } from 'react-router-dom';

/* eslint-disable-next-line */
export interface SharedFeatureProtectedRouteProps {
  isAllowed: boolean;
  redirectPath?: string;
}

export const StyledSharedFeatureProtectedRoute: FC<
  SharedFeatureProtectedRouteProps
> = ({ isAllowed, redirectPath = '/', children }) => {
  return !isAllowed ? (
    <Navigate to={redirectPath} replace />
  ) : (
    <div>{children}</div>
  );
};
