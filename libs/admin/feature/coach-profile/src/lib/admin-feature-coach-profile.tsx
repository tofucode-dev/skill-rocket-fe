import { FC, useEffect, useState } from 'react';
import {
  ICoachProfile,
  ICoachSpot,
  ISelectedCoachSpot,
  STATUS
} from '@skill-rocket-fe/shared/types';
import { SharedUiCoachProfileForm } from '@skill-rocket-fe/shared/ui/coach-profile-form';
import { useFormik } from 'formik';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import {
  mapCoachSpotsToSelectedSpots,
  mapSelectedSpotsToCoachSpots
} from '@skill-rocket-fe/shared/feature/booking-calendar';
import { api } from '@skill-rocket-fe/shared/api';
import {
  coachProfileLoadingStatusSelector,
  coachProfileSelector,
  getCoachProfile
} from '@skill-rocket-fe/admin/state';
import { useParams } from 'react-router-dom';

/* eslint-disable-next-line */
export interface AdminFeatureCoachProfileProps {}

export const AdminFeatureCoachProfile: FC<
  AdminFeatureCoachProfileProps
> = () => {
  const loadingStatus = useSelector(coachProfileLoadingStatusSelector);
  const coachProfile = useSelector(coachProfileSelector);
  const dispatch = useDispatch<any>();
  const { t } = useTranslation();
  const { id } = useParams();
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
    if (id) {
      dispatch(getCoachProfile(id));
    }
  }, []);

  useEffect(() => {
    if (coachProfile && loadingStatus === STATUS.SUCCESS) {
      fillForm(coachProfile);
    } else {
      setFormInitialized(true);
    }
  }, [coachProfile]);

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
      .put(`admin/coach/profile/${id}`, {
        ...form,
        spots: mapSelectedSpotsToCoachSpots(form.spots as ISelectedCoachSpot[]),
        description: JSON.stringify(form.description)
      })
      .then(() => {
        //TODO success
      })
      .catch((err) => {
        console.error(err);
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
