import { FC } from 'react';
import styled from 'styled-components';

interface IParagraph {
  attributes: any;
  children: any;
  style: any;
}

const StyledParagraph = styled.div`
  font-size: 16px;
`;

export const Paragraph: FC<IParagraph> = ({ attributes, children, style }) => (
  <StyledParagraph {...attributes} style={style}>
    {children}
  </StyledParagraph>
);
