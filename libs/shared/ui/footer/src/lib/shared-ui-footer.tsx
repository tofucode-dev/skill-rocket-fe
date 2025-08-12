import styled from 'styled-components';
import { FC } from 'react';
import { borderGray } from '@skill-rocket-fe/shared/theme';

/* eslint-disable-next-line */
export interface SharedUiFooterProps {}

const StyledSharedUiFooter = styled.div`
  position: absolute;
  bottom: 0;
  right: 0;
  height: 50px;
  width: 100%;
  display: flex;
  background-color: ${({ theme }) => `${theme.palette.background.paper}`};
  border-radius: 0 0 4px 4px;
  border-bottom: 1px solid ${borderGray};
  justify-content: center;
  align-items: center;
`;

export const SharedUiFooter: FC<SharedUiFooterProps> = ({ children }) => {
  return <StyledSharedUiFooter>{children}</StyledSharedUiFooter>;
};
