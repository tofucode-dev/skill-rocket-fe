import { FC, HTMLAttributes, ReactNode } from 'react';
import styled from 'styled-components';
import { Link } from './link';
import { Image } from './image';
import { Paragraph } from '../common/paragraph';
import { Typography } from '@mui/material';

export interface IElement {
  attributes?: HTMLAttributes<any>;
  children?: ReactNode;
  element?: any;
}

const StyledBlockquote = styled.blockquote`
  background: rgba(0, 0, 0, 0.25);
  padding: 1rem;
  border-radius: 4px;
`;

export const Element: FC<IElement> = ({ attributes, children, element }) => {
  const style = { textAlign: element.align };
  switch (element.type) {
    case 'block-quote':
      return (
        <StyledBlockquote style={style} {...attributes}>
          {children}
        </StyledBlockquote>
      );
    case 'bulleted-list':
      return (
        <ul style={style} {...attributes}>
          {children}
        </ul>
      );
    case 'heading-one':
      return (
        <Typography variant={'h4'} style={style} {...attributes}>
          {children}
        </Typography>
      );
    case 'heading-two':
      return (
        <Typography variant={'h5'} style={style} {...attributes}>
          {children}
        </Typography>
      );
    case 'list-item':
      return (
        <li style={style} {...attributes}>
          {children}
        </li>
      );
    case 'numbered-list':
      return (
        <ol style={style} {...attributes}>
          {children}
        </ol>
      );
    case 'link':
      return (
        <Link attributes={attributes} element={element} children={children} />
      );
    case 'image':
      return (
        <Image
          attributes={attributes}
          element={element}
          children={children}
          style={style}
        />
      );
    default:
      return (
        <Paragraph style={style} attributes={attributes} children={children} />
      );
  }
};
