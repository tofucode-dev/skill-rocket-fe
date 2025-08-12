import styled from 'styled-components';

import { AuthUiContainerCard } from '@skill-rocket-fe/auth/ui/container-card';
import { FC } from 'react';
import { AuthFeatureLoginForm } from '@skill-rocket-fe/auth/ui/login-form';

/* eslint-disable-next-line */
export interface AuthFeatureLoginProps {}

const BackgroundImage = `url('/assets/lol-board-background.jpeg')`;

const StyledAuthFeatureLogin = styled.div`
  padding: 10% 25%;
  height: calc(100% - 80px);
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;

  &::after {
    background-image: ${BackgroundImage};
    position: absolute;
    content: '';
    width: 100%;
    height: 100%;
    opacity: 0.2;
    top: 0;
    right: 0;
    background-position: center;
    background-repeat: no-repeat;
    background-attachment: fixed;
    z-index: -1;
  }
`;

export const AuthFeatureLogin: FC<AuthFeatureLoginProps> = () => {
  return (
    <StyledAuthFeatureLogin>
      <AuthUiContainerCard>
        <AuthFeatureLoginForm />
      </AuthUiContainerCard>
    </StyledAuthFeatureLogin>
  );
};
