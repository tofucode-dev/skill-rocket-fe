import { FC } from 'react';
import { useSlate } from 'slate-react';
import {
  InsertImageIcon,
  useTextEditor
} from '@skill-rocket-fe/shared/ui/text-editor';
import { Button } from '../common/button';
import { Icon } from '../common/icon';

// eslint-disable-next-line @typescript-eslint/no-empty-interface
interface IImageButton {}
export const ImageButton: FC<IImageButton> = () => {
  const editor = useSlate();
  const { isBlockActive, insertImage2 } = useTextEditor();
  return (
    <Button
      active={isBlockActive(editor, 'image')}
      onMouseDown={(event: any) => {
        event.preventDefault();
        const url = prompt('Enter URL');
        insertImage2(editor, url);
      }}
    >
      <Icon>{<InsertImageIcon />}</Icon>
    </Button>
  );
};
