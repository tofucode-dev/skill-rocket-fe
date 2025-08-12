import styled from 'styled-components';
import { Link } from '@mui/material';
import { FC } from 'react';

export interface SharedUiLinkProps {
  underline: 'none' | 'always' | 'hover';
  onClick: () => void;
  label: string;
}

const StyledLink = styled(Link)`
  &:hover {
    cursor: pointer;
  }
`;

export const SharedUiLink: FC<SharedUiLinkProps> = ({
  underline,
  onClick,
  label
}) => {
  return (
    <StyledLink underline={underline} onClick={onClick}>
      {label}
    </StyledLink>
  );
};
