import { createAsyncThunk } from '@reduxjs/toolkit';
import jwt_decode from 'jwt-decode';
import dayjs from 'dayjs';

export interface ITokenMetadata {
  iat: number;
  exp: number;
}

export const loadUserFromToken = createAsyncThunk(
  'auth/load-user-from-token',
  async ({ localStorageUtils, authUtils }: any) => {
    try {
      const token = localStorageUtils.getItem('access_token');
      const refreshToken = localStorageUtils.getItem('refresh_token');
      if (!token || token === '' || !refreshToken || refreshToken === '') {
        return Promise.resolve();
      }
      const decodedToken: ITokenMetadata = jwt_decode(token);
      const isTokenActive = dayjs(decodedToken.exp * 1000).isAfter(dayjs());
      if (isTokenActive) {
        authUtils.setApiCredentials(token, refreshToken);
        try {
          authUtils.fetchUserDetails();
        } catch (error) {
          return error;
        }
      } else {
        return Promise.resolve();
      }
    } catch (error) {
      return error;
    }
  }
);
