import axios from 'axios';

export interface IApiCredentials {
  token?: string;
}

const credentials: IApiCredentials = {
  token: undefined
};

export const setCredentials = (newCredentials: IApiCredentials) => {
  Object.assign(credentials, newCredentials);
};

const baseURL = `${process.env['NX_API_BASE_URL']}/api`;

export const api = axios.create({
  baseURL,
  headers: {
    Accept: '*/*',
    'Access-Control-Allow-Origin': '*'
  }
});

api.interceptors.request.use((config) => {
  if (credentials.token && config.headers) {
    config.headers['Authorization'] = `Bearer ${credentials.token}`;
  }
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    const originalConfig = err.config;
    console.log(err);
    if (
      originalConfig.url !== 'api/auth/signin' &&
      err.response &&
      credentials.token
    ) {
      // Access Token was expired
      if (err.response.status === 401 && !originalConfig._retry) {
        originalConfig._retry = true;
        try {
          api
            .post('/auth/refresh-token', {
              refreshToken: localStorage.getItem('refresh_token')
            })
            .then((res) => {
              const { accessToken, refreshToken } = res.data;
              setCredentials({ token: accessToken });
              localStorage.setItem('refresh_token', refreshToken);
              return api(originalConfig);
            });
        } catch (_error) {
          return Promise.reject(_error);
        }
      } else {
        return Promise.reject(err?.response?.data);
      }
    }
    return Promise.reject(err?.response?.data);
  }
);
