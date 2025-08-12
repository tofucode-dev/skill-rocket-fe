import { FC, useRef } from 'react';
import { useFocused, useSelected, useSlateStatic } from 'slate-react';
import styled from 'styled-components';

import { cardBackground, fontWhite } from '@skill-rocket-fe/shared/theme';
import {
  RemoveLinkIcon,
  useTextEditor
} from '@skill-rocket-fe/shared/ui/text-editor';

export interface ILink {
  attributes?: any;
  element?: any;
  children?: any;
}

const StyledLink = styled.a`
  display: inline;
  position: relative;
`;

const LinkPopup = styled.div`
  position: absolute;
  left: 0;
  display: flex;
  align-items: center;
  background-color: ${cardBackground};
  padding: 6px 10px;
  gap: 10px;
  border-radius: 4px;
  border: ${fontWhite}80 1px solid;
  font-size: 14px;
  z-index: 1000;
`;

const StyledIcon = styled.div`
  border-left: 1px solid ${fontWhite}20;
  padding-left: 0.5rem;
  display: flex;
  justify-content: center;
  align-items: center;
  &:hover {
    cursor: pointer;
  }
`;

export const Link: FC<ILink> = ({ attributes, element, children }) => {
  const editor = useSlateStatic();
  const selected = useSelected();
  const focused = useFocused();
  const { removeLink } = useTextEditor();
  const linkRef = useRef(null);

  const deleteLink = () => {
    removeLink(editor);
  };

  return (
    <StyledLink>
      <a {...attributes} href={element.href} ref={linkRef}>
        {children}
      </a>
      {selected && focused && (
        <LinkPopup contentEditable={false}>
          <a href={element?.href}>{element?.href}</a>
          <StyledIcon onClick={deleteLink}>{<RemoveLinkIcon />}</StyledIcon>
        </LinkPopup>
      )}
    </StyledLink>
  );
};
