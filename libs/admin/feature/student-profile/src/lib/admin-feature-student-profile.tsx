import { FC, useEffect } from 'react';
import { IStudentProfile, STATUS } from '@skill-rocket-fe/shared/types';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { useFormik } from 'formik';
import { api } from '@skill-rocket-fe/shared/api';
import {
  getStudentProfile,
  studentProfileLoadingStatusSelector,
  studentProfileSelector
} from '@skill-rocket-fe/admin/state';
import { useParams } from 'react-router-dom';
import { SharedUiStudentProfileForm } from '@skill-rocket-fe/shared/ui/student-profile-form';

/* eslint-disable-next-line */
export interface AdminFeatureStudentProfileProps {}

export const AdminFeatureStudentProfile: FC<
  AdminFeatureStudentProfileProps
> = () => {
  const loadingStatus = useSelector(studentProfileLoadingStatusSelector);
  const profile = useSelector(studentProfileSelector);
  const dispatch = useDispatch<any>();
  const { id } = useParams();
  const { t } = useTranslation();
  const INITIAL_VALUES: IStudentProfile = {
    firstname: '',
    lastname: '',
    nickname: '',
    discord: '',
    languages: []
  };

  useEffect(() => {
    if (id) {
      dispatch(getStudentProfile(id));
    }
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
        .put(`admin/student/profile/${id}`, form)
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
