import { FC, useMemo } from 'react';
import { useFocused, useSelected } from 'slate-react';
import styled from 'styled-components';

interface IImage {
  attributes: any;
  element: any;
  style: any;
}

const ImageWrapper = styled.div`
  width: 100%;
  display: flex;
`;

const Content = styled.div`
  user-select: none;
  cursor: default;
  caret-color: transparent;
`;

const ImageElement = styled.img<{ highlight: boolean }>`
  box-shadow: ${({ highlight, theme }) =>
    highlight ? `0 0 3px 3px ${theme.palette.secondary.main}` : 'none'};
`;

export const Image: FC<IImage> = ({ attributes, element, children, style }) => {
  const selected = useSelected();
  const focused = useFocused();

  const justifyImage = useMemo(() => {
    switch (style?.textAlign) {
      case 'center': {
        return 'center';
      }
      case 'right': {
        return 'flex-end';
      }
      case 'left': {
        return 'flex-start';
      }
      default: {
        return 'flex-start';
      }
    }
  }, [style?.textAlign]);

  return (
    <ImageWrapper {...attributes} style={{ justifyContent: justifyImage }}>
      <Content unselectable='on'>
        <ImageElement
          alt={element.alt}
          src={element.src}
          highlight={selected && focused}
        />
        {children}
      </Content>
    </ImageWrapper>
  );
};
