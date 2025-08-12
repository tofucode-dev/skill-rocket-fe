import React, { PropsWithChildren, Ref } from 'react';
import { BaseProps } from '../types';
import styled from 'styled-components';

const StyledIcon = styled.span`
  width: 24px;
  height: 24px;
  margin-right: 1rem;
  transform: scale(0.8);
`;

export const Icon = React.forwardRef(
  (
    { className, ...props }: PropsWithChildren<BaseProps>,
    ref: Ref<HTMLSpanElement> = null
  ) => <StyledIcon {...props} ref={ref} className={className} />
);
