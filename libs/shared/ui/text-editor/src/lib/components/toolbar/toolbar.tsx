import React, { PropsWithChildren, Ref } from 'react';
import { Menu } from './menu';
import styled from 'styled-components';
import { BaseProps, OrNull } from '../types';
import { borderGray } from '@skill-rocket-fe/shared/theme';

const StyledToolbar = styled(Menu)`
  position: relative;
  padding: 0.5rem;
  border-bottom: 1px solid ${borderGray};
`;

export const Toolbar = React.forwardRef(
  (
    { className, ...props }: PropsWithChildren<BaseProps>,
    ref: Ref<OrNull<HTMLDivElement>>
  ) => <StyledToolbar {...props} ref={ref} className={className} />
);
