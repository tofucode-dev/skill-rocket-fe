import { FC, useState } from 'react';
import { useSlate } from 'slate-react';
import { Button } from '../common/button';
import { Icon } from '../common/icon';
import styled from 'styled-components';
import { HexColorPicker } from 'react-colorful';
import { useComponentVisible } from '@skill-rocket-fe/shared/hooks';
import {
  ColorIcon,
  useTextEditor
} from '@skill-rocket-fe/shared/ui/text-editor';

const Container = styled.div`
  position: relative;
`;

const ColorPickerWrapper = styled.div`
  position: absolute;
  z-index: 1000;
  top: 30px;
`;

export const ColorButton: FC = () => {
  const editor = useSlate();
  const [color, setColor] = useState<string>('#aabbcc');
  const { addMarkData, isMarkActive } = useTextEditor();

  const { ref, isComponentVisible, setIsComponentVisible } =
    useComponentVisible(false);

  const handleColorChange = (newColor: string) => {
    addMarkData(editor, { format: 'color', value: newColor });
    setColor(newColor);
  };

  return (
    <Container>
      <Button
        reversed
        active={isMarkActive(editor, 'color')}
        onClick={(event: any) => {
          event.preventDefault();
          setIsComponentVisible((prevState) => !prevState);
        }}
      >
        <Icon>
          <ColorIcon />
        </Icon>
      </Button>
      {isComponentVisible && (
        <ColorPickerWrapper ref={ref}>
          <HexColorPicker color={color} onChange={handleColorChange} />
        </ColorPickerWrapper>
      )}
    </Container>
  );
};
