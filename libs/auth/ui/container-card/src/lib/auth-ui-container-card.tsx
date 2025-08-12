import styled from 'styled-components';
import { FC } from 'react';
import Image from './authContainerImg.png';
import { ICommonProps } from '@skill-rocket-fe/shared/types';
import { SharedUiContainerCard } from '@skill-rocket-fe/shared/ui/container-card';

/* eslint-disable-next-line */
export interface AuthUiContainerCardProps extends ICommonProps {}

const StyledImage = styled.div`
  width: 400px;
  background-image: url(${Image});
  background-size: cover;
  background-repeat: no-repeat;
  background-position-x: 50%;
  border-radius: 0.5rem 0 0 0.5rem;
  position: relative;
  display: flex;
  justify-content: center;
`;

const StyledLogo = styled.img`
  width: 200px;
  height: 70px;
  margin: auto;
  position: absolute;
  bottom: 0;
`;

export const AuthUiContainerCard: FC<AuthUiContainerCardProps> = ({
  children
}) => {
  return (
    <SharedUiContainerCard
      imageContent={
        <StyledImage>
          <StyledLogo src={'/assets/logo-name.svg'} alt='logo' />
        </StyledImage>
      }
    >
      {children}
    </SharedUiContainerCard>
  );
};
