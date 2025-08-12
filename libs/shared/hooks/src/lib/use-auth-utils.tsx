import { api, setCredentials } from '@skill-rocket-fe/shared/api';
import { authActions } from '@skill-rocket-fe/auth/state';
import { useDispatch } from 'react-redux';
import { userActions } from '@skill-rocket-fe/user/state';
import { IUser } from '@skill-rocket-fe/shared/types';

export function useAuthUtils() {
  const dispatch = useDispatch();

  const setApiCredentials = (token: string, refreshToken: string) => {
    setCredentials({ token });
    dispatch(authActions.saveCredentials({ accessToken: token, refreshToken }));
  };

  const setTokensInLocalStorage = (
    accessToken: string,
    refreshToken: string
  ) => {
    localStorage.setItem('access_token', accessToken);
    localStorage.setItem('refresh_token', refreshToken);
  };

  const clearCredentials = async () => {
    await dispatch(authActions.removeCredentials());
    await dispatch(userActions.userLogout());
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
  };

  const setUserDetails = (user: IUser) => {
    dispatch(userActions.userLogin(user));
  };

  const fetchUserDetails = () => {
    api.post('/user/self').then(
      (userResponse) => {
        const { username, email, roles, id } = userResponse.data as IUser;
        dispatch(userActions.userLogin({ username, email, roles, id }));
        return Promise.resolve();
      },
      (error) => {
        throw error;
      }
    );
  };

  return {
    setApiCredentials,
    fetchUserDetails,
    setTokensInLocalStorage,
    clearCredentials,
    setUserDetails
  };
}
