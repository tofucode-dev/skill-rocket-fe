import React, { PropsWithChildren, Ref } from 'react';
import styled from 'styled-components';
import { BaseProps } from '../types';

const StyledMenu = styled.div`
  display: flex;
  align-items: center;
`;
export const Menu = React.forwardRef(
  (
    { className, ...props }: PropsWithChildren<BaseProps>,
    ref: Ref<HTMLDivElement> = null
  ) => <StyledMenu {...props} ref={ref} className={className} />
);
