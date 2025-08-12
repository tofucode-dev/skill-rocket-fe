import styled from 'styled-components';
import { FC } from 'react';
import { borderGray, cardBackground } from '@skill-rocket-fe/shared/theme';

/* eslint-disable-next-line */
export interface SharedUiContainerCardProps {
  imageContent?: JSX.Element;
  className?: string;
  contentPadding?: string;
}

const StyledSharedUiContainerCard = styled.div`
  border-radius: 0.5rem;
  background: ${cardBackground};
  border: 1px solid ${borderGray};
  display: flex;
  height: fit-content;
  width: fit-content;
`;

const Content = styled.div<{ padding?: string }>`
  width: 100%;
  height: 100%;
  padding: ${({ padding }) => (padding ? `${padding}` : '2rem')};
  overflow: hidden;
`;

export const SharedUiContainerCard: FC<SharedUiContainerCardProps> = ({
  children,
  imageContent,
  className,
  contentPadding
}) => {
  return (
    <StyledSharedUiContainerCard className={className}>
      {imageContent && imageContent}
      <Content padding={contentPadding}>{children}</Content>
    </StyledSharedUiContainerCard>
  );
};
