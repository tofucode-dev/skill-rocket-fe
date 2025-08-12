import { FC } from 'react';
import { useSlate } from 'slate-react';
import { Button } from '../common/button';
import { Icon } from '../common/icon';
import {
  InsertLinkIcon,
  useTextEditor
} from '@skill-rocket-fe/shared/ui/text-editor';

// eslint-disable-next-line @typescript-eslint/no-empty-interface
interface ILinkButton {}
export const LinkButton: FC<ILinkButton> = () => {
  const editor = useSlate();
  const { isBlockActive, insertLink } = useTextEditor();
  return (
    <Button
      active={isBlockActive(editor, 'link')}
      onMouseDown={(event: any) => {
        event.preventDefault();
        const url = prompt('Enter URL');
        insertLink(editor, url);
      }}
    >
      <Icon>{<InsertLinkIcon />}</Icon>
    </Button>
  );
};
