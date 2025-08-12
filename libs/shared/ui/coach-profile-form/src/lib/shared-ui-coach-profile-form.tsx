import styled from 'styled-components';
import { SharedUiProfilePictureField } from '@skill-rocket-fe/shared/ui/profile-picture-field';
import { SharedUiTextField } from '@skill-rocket-fe/shared/ui/text-field';
import { SharedUiSelect } from '@skill-rocket-fe/shared/ui/select';
import { euLanguages, GAMES_OPTIONS } from '@skill-rocket-fe/shared/constants';
import { SharedUiTextEditor } from '@skill-rocket-fe/shared/ui/text-editor';
import {
  GAME,
  ICoachProfile,
  ISelectedCoachSpot,
  LOL_RANK,
  LOL_ROLE,
  LOL_SERVER,
  VALORANT_RANK,
  VALORANT_ROLE,
  VALORANT_SERVER
} from '@skill-rocket-fe/shared/types';
import { FormControlLabel, Switch } from '@mui/material';
import { FC, ReactNode, useEffect } from 'react';
import { SharedFeatureBookingCalendar } from '@skill-rocket-fe/shared/feature/booking-calendar';
import { SharedUiButton } from '@skill-rocket-fe/shared/ui/button';
import { FormikProps } from 'formik';
import { enumToSelectOptions } from '@skill-rocket-fe/shared/utils';
import { useTranslation } from 'react-i18next';

/* eslint-disable-next-line */
export interface SharedUiCoachProfileFormProps {
  formik: FormikProps<ICoachProfile>;
}

const StyledSharedUiCoachProfileForm = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const FormColumn = styled.div`
  width: 33%;
`;

const FormRow = styled.div`
  display: flex;
  flex-direction: row;
  gap: 2rem;
`;

const Buttons = styled.div`
  display: flex;
  justify-content: flex-end;
  align-items: center;
  margin-bottom: 2rem;
  width: 100%;
`;

const StyledCalendar = styled(SharedFeatureBookingCalendar)`
  margin-bottom: 1rem;
  width: 100%;
`;

const SaveButton = styled(SharedUiButton)`
  width: 150px;
`;

export const SharedUiCoachProfileForm: FC<SharedUiCoachProfileFormProps> = ({
  formik
}) => {
  const { t } = useTranslation();

  useEffect(() => {
    /*Clear Game info when game changed*/
    formik.setFieldValue('gameInfo', {
      roles: [],
      servers: [],
      rank: undefined
    });
  }, [formik.values.game]);

  const handlePriceChange = (price: string) => {
    //TODO can be moved to utils
    let newPrice = price;
    const dotCheck = price.indexOf('..');
    if (dotCheck >= 0) {
      newPrice = newPrice.replace('..', '.');
    }
    //strip out commas
    newPrice = newPrice.replace(/,/g, '');
    //strip out all non-numeric characters (leaving decimal)
    newPrice = newPrice.replace(/[^0-9.]/g, '');
    //enforce 2 decimal places (max)
    const totalLength = newPrice.length;
    const only2DecimalsCount = newPrice.indexOf('.');

    if (only2DecimalsCount >= 0 && totalLength > only2DecimalsCount + 2) {
      newPrice = newPrice.substring(0, only2DecimalsCount + 3);
    }

    formik.setFieldValue('price', newPrice);
  };

  interface IGameFields {
    firstColumn: ReactNode;
    secondColumn: ReactNode;
    thirdColumn: ReactNode;
  }

  const generateGameFields = (game: GAME): IGameFields | null => {
    /*Render game info fields*/
    switch (game) {
      case GAME.LEAGUE_OF_LEGENDS:
        return {
          firstColumn: (
            <SharedUiSelect
              options={enumToSelectOptions(LOL_RANK)}
              title={t('coachProfile.rank')}
              value={formik.values.gameInfo?.rank ?? ''}
              onChange={(rank) =>
                formik.setFieldValue('gameInfo.rank', rank as string)
              }
              placeholder={t('coachProfile.rankPlaceholder')}
            />
          ),
          secondColumn: (
            <SharedUiSelect
              multiple
              options={enumToSelectOptions(LOL_ROLE)}
              title={t('coachProfile.roles')}
              value={formik.values.gameInfo?.roles ?? []}
              onChange={(roles) =>
                formik.setFieldValue('gameInfo.roles', roles as string[])
              }
              placeholder={t('coachProfile.rolesPlaceholder')}
            />
          ),
          thirdColumn: (
            <SharedUiSelect
              multiple
              options={[...enumToSelectOptions(LOL_SERVER, true)]}
              title={t('coachProfile.servers')}
              value={formik.values.gameInfo?.servers ?? []}
              onChange={(servers) => {
                formik.setFieldValue('gameInfo.servers', servers as string[]);
              }}
              placeholder={t('coachProfile.serversPlaceholder')}
            />
          )
        };
      case GAME.VALORANT:
        return {
          firstColumn: (
            <SharedUiSelect
              options={enumToSelectOptions(VALORANT_RANK)}
              title={t('coachProfile.rank')}
              value={formik.values.gameInfo?.rank ?? ''}
              onChange={(rank) =>
                formik.setFieldValue('gameInfo.rank', rank as string)
              }
              placeholder={t('coachProfile.rankPlaceholder')}
            />
          ),
          secondColumn: (
            <SharedUiSelect
              multiple
              options={enumToSelectOptions(VALORANT_ROLE)}
              title={t('coachProfile.roles')}
              value={formik.values.gameInfo?.roles ?? []}
              onChange={(roles) =>
                formik.setFieldValue('gameInfo.roles', roles as string[])
              }
              placeholder={t('coachProfile.rolesPlaceholder')}
            />
          ),
          thirdColumn: (
            <SharedUiSelect
              multiple
              options={enumToSelectOptions(VALORANT_SERVER)}
              title={t('coachProfile.servers')}
              value={formik.values.gameInfo?.servers ?? []}
              onChange={(servers) =>
                formik.setFieldValue('gameInfo.servers', servers as string[])
              }
              placeholder={t('coachProfile.serversPlaceholder')}
            />
          )
        };
      default:
        return null;
    }
  };

  const getGameInfoFields = () => {
    return formik.values.game ? generateGameFields(formik.values.game) : null;
  };

  return (
    <StyledSharedUiCoachProfileForm>
      <FormRow>
        <FormColumn>
          <SharedUiProfilePictureField
            title={t('coachProfile.profilePicture')}
            imageId={formik.values.profilePictureId}
            onImageChange={(profilePictureId: string) =>
              formik.setFieldValue('profilePictureId', profilePictureId)
            }
          />
          <SharedUiTextField
            title={`${t('coachProfile.trait')} #1`}
            value={formik.values.traits[0]}
            onChange={(trait) => formik.setFieldValue('traits[0]', trait)}
            placeholder={t('coachProfile.traitPlaceholder')}
          />
          <SharedUiSelect
            options={GAMES_OPTIONS}
            title={t('coachProfile.game')}
            value={formik.values.game}
            onChange={(game) => formik.setFieldValue('game', game as string)}
            placeholder={t('coachProfile.gamePlaceholder')}
          />
          {getGameInfoFields()?.firstColumn}
        </FormColumn>
        <FormColumn>
          <SharedUiTextField
            title={t('coachProfile.firstName')}
            value={formik.values.firstname}
            onChange={(firstname) =>
              formik.setFieldValue('firstname', firstname)
            }
            placeholder={t('coachProfile.firstNamePlaceholder')}
          />
          <SharedUiTextField
            title={t('coachProfile.nickname')}
            value={formik.values.nickname}
            onChange={(nickname) => formik.setFieldValue('nickname', nickname)}
            placeholder={t('coachProfile.nicknamePlaceholder')}
          />
          <SharedUiTextField
            title={`${t('coachProfile.trait')} #2`}
            value={formik.values.traits[1]}
            onChange={(trait) => formik.setFieldValue('traits[1]', trait)}
            placeholder={t('coachProfile.traitPlaceholder')}
          />
          <SharedUiTextField
            cash
            title={`${t('coachProfile.price')}(€/h)`}
            value={formik.values.price}
            onChange={(price) => handlePriceChange(price)}
            placeholder={t('coachProfile.pricePlaceholder')}
          />
          {getGameInfoFields()?.secondColumn}
        </FormColumn>
        <FormColumn>
          <SharedUiTextField
            title={t('coachProfile.lastName')}
            value={formik.values.lastname}
            onChange={(lastname) => formik.setFieldValue('lastname', lastname)}
            placeholder={t('coachProfile.lastNamePlaceholder')}
          />
          <SharedUiTextField
            title={t('coachProfile.discord')}
            value={formik.values.discord}
            onChange={(discord) => formik.setFieldValue('discord', discord)}
            placeholder={t('coachProfile.discordPlaceholder')}
          />
          <SharedUiTextField
            title={`${t('coachProfile.trait')} #3`}
            value={formik.values.traits[2]}
            onChange={(trait) => formik.setFieldValue('traits[2]', trait)}
            placeholder={t('coachProfile.traitPlaceholder')}
          />
          <SharedUiSelect
            multiple
            options={euLanguages}
            title={t('coachProfile.languages')}
            value={formik.values.languages}
            onChange={(languages) =>
              formik.setFieldValue('languages', languages as string[])
            }
            placeholder={t('coachProfile.languagesPlaceholder')}
          />
          {getGameInfoFields()?.thirdColumn}
        </FormColumn>
      </FormRow>
      <FormRow>
        <SharedUiTextEditor
          title={t('coachProfile.about')}
          value={formik.values.description}
          onChange={(editorValue) =>
            formik.setFieldValue('description', editorValue)
          }
        />
      </FormRow>
      <FormRow>
        <StyledCalendar
          availableSpots={[]}
          title={t('coachProfile.calendar')}
          selectedSpots={formik?.values?.spots as ISelectedCoachSpot[]}
          coachMode
          onSpotsChange={(spots) => formik.setFieldValue('spots', spots)}
        />
      </FormRow>
      <FormRow>
        <FormControlLabel
          componentsProps={{ typography: { variant: 'body2' } }}
          control={
            <Switch
              color={'secondary'}
              disableRipple
              checked={formik.values.isPublic}
              onChange={(e, isPublic) =>
                formik.setFieldValue('isPublic', isPublic)
              }
            />
          }
          label={t('coachProfile.public')}
        />
        <Buttons>
          <SaveButton
            height={'50px'}
            label={'Save'}
            size={'small'}
            variant={'contained'}
            onClick={formik.submitForm}
            color={'secondary'}
          />
        </Buttons>
      </FormRow>
    </StyledSharedUiCoachProfileForm>
  );
};
