import { FC } from 'react';
import { useSlate } from 'slate-react';
import { Button } from '../common/button';
import { Icon } from '../common/icon';
import { useTextEditor } from '@skill-rocket-fe/shared/ui/text-editor';

interface IBlockButton {
  format:
    | 'heading-one'
    | 'heading-two'
    | 'block-quote'
    | 'numbered-list'
    | 'bulleted-list'
    | 'left'
    | 'center'
    | 'right'
    | 'justify';
  icon: any;
}
export const BlockButton: FC<IBlockButton> = ({ format, icon }) => {
  const editor = useSlate();
  const { isBlockActive, toggleBlock, TEXT_ALIGN_TYPES } = useTextEditor();
  return (
    <Button
      reversed
      active={isBlockActive(
        editor,
        format,
        TEXT_ALIGN_TYPES.includes(format) ? 'align' : 'type'
      )}
      onMouseDown={(event: any) => {
        event.preventDefault();
        toggleBlock(editor, format);
      }}
    >
      <Icon>{icon}</Icon>
    </Button>
  );
};
