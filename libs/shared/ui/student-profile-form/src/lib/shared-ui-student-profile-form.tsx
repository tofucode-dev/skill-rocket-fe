import styled from 'styled-components';
import { SharedUiTextField } from '@skill-rocket-fe/shared/ui/text-field';
import { SharedUiSelect } from '@skill-rocket-fe/shared/ui/select';
import { euLanguages } from '@skill-rocket-fe/shared/constants';
import { SharedUiButton } from '@skill-rocket-fe/shared/ui/button';
import { FC } from 'react';
import { FormikProps } from 'formik';
import { IStudentProfile } from '@skill-rocket-fe/shared/types';
import { useTranslation } from 'react-i18next';

/* eslint-disable-next-line */
export interface SharedUiStudentProfileFormProps {
  formik: FormikProps<IStudentProfile>;
}

const StyledSharedUiStudentProfileForm = styled.div`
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
  width: 100%;
`;

const SaveButton = styled(SharedUiButton)`
  width: 150px;
`;

export const SharedUiStudentProfileForm: FC<
  SharedUiStudentProfileFormProps
> = ({ formik }) => {
  const { t } = useTranslation();
  return (
    <StyledSharedUiStudentProfileForm>
      <FormRow>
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
        </FormColumn>
        <FormColumn>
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
        </FormColumn>
      </FormRow>
      <FormRow>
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
    </StyledSharedUiStudentProfileForm>
  );
};
