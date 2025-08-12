import { useSlate } from 'slate-react';
import { Button } from '../common/button';
import { Icon } from '../common/icon';
import { FC } from 'react';
import { useTextEditor } from '@skill-rocket-fe/shared/ui/text-editor';

interface IMarkButton {
  format: 'bold' | 'italic' | 'underline' | 'code';
  icon: any;
}
export const MarkButton: FC<IMarkButton> = ({ format, icon }) => {
  const editor = useSlate();
  const { isMarkActive, toggleMark } = useTextEditor();
  return (
    <Button
      active={isMarkActive(editor, format)}
      onMouseDown={(event: any) => {
        event.preventDefault();
        toggleMark(editor, format);
      }}
    >
      <Icon>{icon}</Icon>
    </Button>
  );
};
