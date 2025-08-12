import { useFormik } from 'formik';
import {
  ICoachProfile,
  ICoachSpot,
  ISelectedCoachSpot,
  STATUS
} from '@skill-rocket-fe/shared/types';
import {
  mapCoachSpotsToSelectedSpots,
  mapSelectedSpotsToCoachSpots
} from '@skill-rocket-fe/shared/feature/booking-calendar';
import { api } from '@skill-rocket-fe/shared/api';
import { useDispatch, useSelector } from 'react-redux';
import { getCoachProfile } from '@skill-rocket-fe/coach/state';
import {
  profileLoadingStatusSelector,
  profileSelector
} from '@skill-rocket-fe/coach/state';
import { useTranslation } from 'react-i18next';
import { SharedUiCoachProfileForm } from '@skill-rocket-fe/shared/ui/coach-profile-form';
import { FC, useEffect, useState } from 'react';
import { popupsActions, SNACKBAR_TYPE } from '@skill-rocket-fe/popups/state';

/* eslint-disable-next-line */
export interface CoachFeatureProfileFormProps {}

export const CoachFeatureProfileForm: FC<CoachFeatureProfileFormProps> = () => {
  const loadingStatus = useSelector(profileLoadingStatusSelector);
  const profile = useSelector(profileSelector);
  const dispatch = useDispatch<any>();
  const { t } = useTranslation();
  const [formInitialized, setFormInitialized] = useState<boolean>(false);

  const INITIAL_VALUES: ICoachProfile = {
    firstname: '',
    lastname: '',
    nickname: '',
    discord: '',
    languages: [],
    profilePictureId: undefined,
    price: '',
    game: '',
    gameInfo: {
      roles: [],
      servers: [],
      rank: undefined
    },
    traits: ['', '', ''],
    description: [
      {
        type: 'paragraph',
        children: [{ text: t('coachProfile.aboutPlaceholder') }]
      }
    ],
    spots: [],
    isPublic: false
  };

  useEffect(() => {
    dispatch(getCoachProfile());
  }, []);

  useEffect(() => {
    if (profile && loadingStatus === STATUS.SUCCESS) {
      fillForm(profile);
    } else {
      setFormInitialized(true);
    }
  }, [profile]);

  const fillForm = (profile: ICoachProfile) => {
    formik
      .setValues({
        discord: profile.discord,
        game: profile.game,
        firstname: profile.firstname,
        lastname: profile.lastname,
        nickname: profile.nickname,
        profilePictureId: profile.profilePictureId,
        price: profile.price,
        languages: profile.languages,
        traits: profile.traits,
        spots: mapCoachSpotsToSelectedSpots(profile.spots as ICoachSpot[]),
        description: profile.description
          ? JSON.parse(profile.description)
          : INITIAL_VALUES.description,
        isPublic: profile.isPublic,
        gameInfo: profile.gameInfo
      })
      .then(() => {
        formik.setFieldValue('gameInfo', profile.gameInfo).then(() => {
          setFormInitialized(true);
        });
      });
  };

  const updateProfile = (form: ICoachProfile) => {
    api
      .post('coach/update-profile', {
        ...form,
        spots: mapSelectedSpotsToCoachSpots(form.spots as ISelectedCoachSpot[]),
        description: JSON.stringify(form.description)
      })
      .then(() => {
        dispatch(
          popupsActions.openSnackbar({
            type: SNACKBAR_TYPE.WARNING,
            message: 'Profile updated successfully!'
          })
        );
      })
      .catch((err) => {
        dispatch(
          popupsActions.openSnackbar({
            type: SNACKBAR_TYPE.WARNING,
            message: `${err?.message}`
          })
        );
      });
  };

  const formik = useFormik<ICoachProfile>({
    initialValues: INITIAL_VALUES,
    onSubmit: (form) => {
      updateProfile(form);
    },
    validate: () => {},
    validateOnMount: false,
    validateOnBlur: false,
    validateOnChange: false
  });

  return loadingStatus === STATUS.SUCCESS && formInitialized ? (
    <SharedUiCoachProfileForm formik={formik} />
  ) : (
    <div>loading</div>
  );
};
