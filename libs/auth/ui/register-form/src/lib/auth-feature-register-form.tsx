import styled from 'styled-components';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { FC } from 'react';
import { useFormik } from 'formik';
import { SharedUiButton } from '@skill-rocket-fe/shared/ui/button';
import { Typography } from '@mui/material';
import { SharedUiTextField } from '@skill-rocket-fe/shared/ui/text-field';
import { SharedUiLink } from '@skill-rocket-fe/shared/ui/link';
import { api } from '@skill-rocket-fe/shared/api';
import { ROLE } from '@skill-rocket-fe/shared/types';
import { popupsActions, SNACKBAR_TYPE } from '@skill-rocket-fe/popups/state';
import { useDispatch } from 'react-redux';

/* eslint-disable-next-line */
export interface AuthFeatureRegisterFormProps {}

const StyledAuthFeatureRegisterForm = styled.div`
  display: flex;
  flex-direction: column;
  height: 100%;
`;

interface IRegisterForm {
  email: string;
  username: string;
  password: string;
}

const INITIAL_VALUES: IRegisterForm = {
  email: '',
  username: '',
  password: ''
};

const RegisterButton = styled(SharedUiButton)`
  margin-top: 1rem;
`;

const AlreadyMember = styled.section`
  margin-top: auto;
  display: flex;
  justify-content: center;
  align-items: center;
`;

export const AuthFeatureRegisterForm: FC<AuthFeatureRegisterFormProps> = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const registerUser = (registerUserPayload: IRegisterForm) => {
    api
      .post('auth/signup', { ...registerUserPayload, role: [ROLE.USER] })
      .then(() => {
        dispatch(
          popupsActions.openSnackbar({
            type: SNACKBAR_TYPE.SUCCESS,
            message: `Register successful!`
          })
        );
        navigate('/login');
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

  const validateForm = (form: IRegisterForm): { [key: string]: string }[] => {
    const errors = {} as any;
    if (form.password.length < 4) {
      errors['password'] = 'Password too short!';
    }
    if (form.username.length < 4) {
      errors['username'] = 'Username too short!';
    }
    if (!form.email.includes('@')) {
      errors['email'] = 'Incorrect email!';
    }
    return errors;
  };

  const formik = useFormik<IRegisterForm>({
    initialValues: INITIAL_VALUES,
    onSubmit: (form) => {
      registerUser(form);
    },
    validate: (form) => {
      return validateForm(form);
    },
    validateOnMount: false,
    validateOnBlur: true,
    validateOnChange: false
  });

  return (
    <StyledAuthFeatureRegisterForm>
      <Typography
        sx={{ marginBottom: '2rem', alignSelf: 'center' }}
        variant={'h5'}
      >
        {t('register.title')}
      </Typography>
      <SharedUiTextField
        title={t('login.email')}
        value={formik.values.email}
        onChange={(email: string) => formik.setFieldValue('email', email)}
        placeholder={t('login.emailPlaceholder')}
        hasError={!!formik.errors.email}
        error={formik.errors.email}
      />
      <SharedUiTextField
        title={t('login.username')}
        value={formik.values.username}
        onChange={(username: string) =>
          formik.setFieldValue('username', username)
        }
        placeholder={t('login.usernamePlaceholder')}
        hasError={!!formik.errors.username}
        error={formik.errors.username}
      />
      <SharedUiTextField
        title={t('login.password')}
        value={formik.values.password}
        onChange={(password: string) =>
          formik.setFieldValue('password', password)
        }
        placeholder={t('login.passwordPlaceholder')}
        type='password'
        hasError={!!formik.errors.password}
        error={formik.errors.password}
      />
      <RegisterButton
        onClick={formik.submitForm}
        color='primary'
        variant='contained'
        label={t('register.register')}
        fullWidth
      />
      <AlreadyMember>
        <Typography sx={{ margin: '2rem 0.5rem 2rem 0' }} variant={'body1'}>
          {t('register.alreadyMember')}
        </Typography>
        <SharedUiLink
          underline={'none'}
          onClick={() => navigate('/login')}
          label={t('login.login')}
        />
      </AlreadyMember>
    </StyledAuthFeatureRegisterForm>
  );
};
