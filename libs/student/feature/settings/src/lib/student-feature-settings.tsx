import styled from 'styled-components';
import { FC } from 'react';

const StyledStudentFeatureSettings = styled.div`
  color: pink;
`;

export const StudentFeatureSettings: FC = () => {
  return (
    <StyledStudentFeatureSettings>
      <h1>Welcome to StudentFeatureSettings!</h1>
    </StyledStudentFeatureSettings>
  );
};
