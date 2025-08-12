import styled from 'styled-components';
import { FC } from 'react';
import { CoachFeatureProfileForm } from '@skill-rocket-fe/coach/feature/profile-form';

/* eslint-disable-next-line */
export interface CoachFeatureProfileProps {}

const StyledCoachFeatureProfile = styled.div`
  position: relative;
  height: calc(100% - 80px);
`;

export const CoachFeatureProfile: FC<CoachFeatureProfileProps> = () => {
  return (
    <StyledCoachFeatureProfile>
      <CoachFeatureProfileForm />
    </StyledCoachFeatureProfile>
  );
};
