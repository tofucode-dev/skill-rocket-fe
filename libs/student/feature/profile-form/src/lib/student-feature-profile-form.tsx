import { FC, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { IStudentProfile, STATUS } from '@skill-rocket-fe/shared/types';
import { useDispatch, useSelector } from 'react-redux';
import { useFormik } from 'formik';
import { api } from '@skill-rocket-fe/shared/api';
import {
  getStudentProfile,
  profileLoadingStatusSelector,
  profileSelector
} from '@skill-rocket-fe/student/state';
import { SharedUiStudentProfileForm } from '@skill-rocket-fe/shared/ui/student-profile-form';

/* eslint-disable-next-line */
export interface StudentFeatureProfileFormProps {}

export const StudentFeatureProfileForm: FC<
  StudentFeatureProfileFormProps
> = () => {
  const loadingStatus = useSelector(profileLoadingStatusSelector);
  const profile = useSelector(profileSelector);
  const dispatch = useDispatch<any>();
  const { t } = useTranslation();
  const INITIAL_VALUES: IStudentProfile = {
    firstname: '',
    lastname: '',
    nickname: '',
    discord: '',
    languages: []
  };

  useEffect(() => {
    dispatch(getStudentProfile());
  }, []);

  useEffect(() => {
    if (profile && loadingStatus === STATUS.SUCCESS) {
      fillForm(profile);
    }
  }, [profile]);

  const formik = useFormik<IStudentProfile>({
    initialValues: INITIAL_VALUES,
    onSubmit: (form) => {
      api
        .post('student/update-profile', form)
        .then(() => {
          //TODO handle errors
        })
        .catch((err) => {
          console.error(err);
        });
    },
    validate: () => {
      //TODO handle validate
    },
    validateOnMount: false,
    validateOnBlur: false,
    validateOnChange: false
  });

  const fillForm = (profile: IStudentProfile) => {
    formik.setValues({
      firstname: profile.firstname,
      lastname: profile.lastname,
      nickname: profile.nickname,
      discord: profile.discord,
      languages: profile.languages
    });
  };

  return loadingStatus === STATUS.SUCCESS ? (
    <SharedUiStudentProfileForm formik={formik} />
  ) : (
    <div>loading</div>
  );
};
