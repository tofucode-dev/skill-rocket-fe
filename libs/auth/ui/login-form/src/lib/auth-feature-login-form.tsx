import styled from 'styled-components';
import { FC } from 'react';
import { useFormik } from 'formik';
import { SharedUiTextField } from '@skill-rocket-fe/shared/ui/text-field';
import { Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { SharedUiButton } from '@skill-rocket-fe/shared/ui/button';
import { useNavigate } from 'react-router-dom';
import { SharedUiLink } from '@skill-rocket-fe/shared/ui/link';
import { api } from '@skill-rocket-fe/shared/api';
import { ROLE } from '@skill-rocket-fe/shared/types';
import { useAuthUtils } from '@skill-rocket-fe/shared/hooks';
import { popupsActions, SNACKBAR_TYPE } from '@skill-rocket-fe/popups/state';
import { useDispatch } from 'react-redux';

/* eslint-disable-next-line */
export interface AuthFeatureLoginFormProps {}

const StyledAuthFeatureLoginForm = styled.div`
  display: flex;
  flex-direction: column;
  height: 100%;
`;

interface ILoginForm {
  username: string;
  password: string;
}

interface ILoginResponse {
  token: string;
  refreshToken: string;
  username: string;
  email: string;
  roles: ROLE[];
  id: number;
}

const INITIAL_VALUES: ILoginForm = {
  username: '',
  password: ''
};

const LoginButton = styled(SharedUiButton)`
  margin-top: 1rem;
`;

const NotAMember = styled.section`
  margin-top: auto;
  display: flex;
  justify-content: center;
  align-items: center;
`;

export const AuthFeatureLoginForm: FC<AuthFeatureLoginFormProps> = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { setApiCredentials, setUserDetails, setTokensInLocalStorage } =
    useAuthUtils();

  const loginUser = (loginUserPayload: ILoginForm) => {
    api
      .post<ILoginResponse>('auth/signin', loginUserPayload)
      .then((res) => {
        const { token, refreshToken } = res.data;
        const { username, email, roles, id } = res.data;
        setApiCredentials(token, refreshToken);
        setUserDetails({ username, email, roles, id });
        setTokensInLocalStorage(token, refreshToken);
        dispatch(
          popupsActions.openSnackbar({
            type: SNACKBAR_TYPE.SUCCESS,
            message: `Login successful!`
          })
        );
        navigate('/');
      })
      .catch((err) => {
        dispatch(
          popupsActions.openSnackbar({
            type: SNACKBAR_TYPE.FAILURE,
            message: `${err?.message ?? 'Something went wrong!'}`
          })
        );
      });
  };

  const formik = useFormik<ILoginForm>({
    initialValues: INITIAL_VALUES,
    onSubmit: (form) => {
      loginUser(form);
    },
    validate: (form) => {
      //TODO
    },
    validateOnMount: false,
    validateOnBlur: true,
    validateOnChange: false
  });

  return (
    <StyledAuthFeatureLoginForm>
      <Typography
        sx={{ marginBottom: '2rem', alignSelf: 'center' }}
        variant={'h5'}
      >
        {t('login.title')}
      </Typography>
      <SharedUiTextField
        title={t('login.username')}
        value={formik.values.username}
        onChange={(username: string) =>
          formik.setFieldValue('username', username)
        }
        placeholder={t('login.usernamePlaceholder')}
      />
      <SharedUiTextField
        title={t('login.password')}
        value={formik.values.password}
        onChange={(password: string) =>
          formik.setFieldValue('password', password)
        }
        placeholder={t('login.passwordPlaceholder')}
        type='password'
      />
      <LoginButton
        onClick={formik.submitForm}
        color='primary'
        variant='contained'
        label={t('login.login')}
        fullWidth
      />
      <NotAMember>
        <Typography sx={{ margin: '2rem 0.5rem 2rem 0' }} variant={'body1'}>
          {t('login.notMember')}
        </Typography>
        <SharedUiLink
          underline={'none'}
          onClick={() => navigate('/register')}
          label={t('register.register')}
        />
      </NotAMember>
    </StyledAuthFeatureLoginForm>
  );
};
