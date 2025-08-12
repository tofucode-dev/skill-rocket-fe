import styled from 'styled-components';
import { FC } from 'react';
import { StudentFeatureProfileForm } from '@skill-rocket-fe/student/feature/profile-form';

/* eslint-disable-next-line */
export interface StudentFeatureProfileProps {}

const StyledStudentFeatureProfile = styled.div``;

export const StudentFeatureProfile: FC<StudentFeatureProfileProps> = () => {
  return (
    <StyledStudentFeatureProfile>
      <StudentFeatureProfileForm />
    </StyledStudentFeatureProfile>
  );
};
