import React, { PropsWithChildren, Ref } from 'react';
import { BaseProps } from '../types';
import { fontWhite } from '@skill-rocket-fe/shared/theme';
import styled from 'styled-components';

const StyledButton = styled.div<{ active?: boolean }>`
  cursor: pointer;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: row;
  color: ${({ active, theme }) =>
    active ? `${theme.palette.secondary.main}` : `${fontWhite}`};
`;

export const Button = React.forwardRef(
  (
    {
      className,
      active,
      ...props
    }: PropsWithChildren<
      {
        active?: boolean;
      } & BaseProps
    >,
    ref: Ref<HTMLDivElement> = null
  ) => (
    <StyledButton {...props} ref={ref} className={className} active={active} />
  )
);
