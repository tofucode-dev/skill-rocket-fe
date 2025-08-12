import styled from 'styled-components';
import { FC } from 'react';
import { AuthUiContainerCard } from '@skill-rocket-fe/auth/ui/container-card';
import { AuthFeatureRegisterForm } from '@skill-rocket-fe/auth/ui/register-form';

/* eslint-disable-next-line */
export interface AuthFeatureRegisterProps {}
const BackgroundImage = `url('/assets/lol-board-background.jpeg')`;
const StyledAuthFeatureRegister = styled.div`
  padding: 10% 25%;
  height: calc(100% - 80px);
  display: flex;
  justify-content: center;
  align-items: center;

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

export const AuthFeatureRegister: FC<AuthFeatureRegisterProps> = () => {
  return (
    <StyledAuthFeatureRegister>
      <AuthUiContainerCard>
        <AuthFeatureRegisterForm />
      </AuthUiContainerCard>
    </StyledAuthFeatureRegister>
  );
};
