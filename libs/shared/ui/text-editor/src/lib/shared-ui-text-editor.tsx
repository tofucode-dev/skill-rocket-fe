import styled from 'styled-components';
import { FC } from 'react';
import { Slate, Editable } from 'slate-react';
import { Descendant } from 'slate';
import { Toolbar } from './components/toolbar/toolbar';
import { MarkButton } from './components/buttons/mark-button';
import { useTextEditor } from './utils/use-text-editor';
import { BlockButton } from './components/buttons/block-button';
import {
  borderGray,
  cardBackground,
  fontWhite
} from '@skill-rocket-fe/shared/theme';
import { ColorButton } from './components/buttons/color-button';
import {
  AlignCenterIcon,
  AlignJustifyIcon,
  AlignLeftIcon,
  AlignRightIcon,
  BoldIcon,
  CodeIcon,
  HeaderOneIcon,
  HeaderTwoIcon,
  ItalicIcon,
  ListBulletedIcon,
  ListNumberedIcon,
  QuoteIcon,
  UnderlineIcon
} from './icons/text-editor-icons';
import { LinkButton } from './components/buttons/link-button';
import { ImageButton } from './components/buttons/image-button';
import { Typography } from '@mui/material';

/* eslint-disable-next-line */
export interface SharedUiTextEditorProps {
  value: Descendant[];
  readonly?: boolean;
  onChange?: (editorValue: any) => void;
  title?: string;
  className?: string;
}

const StyledSharedUiTextEditor = styled.div`
  width: 100%;
  height: fit-content;
`;

const TextEditorWrapper = styled.div`
  height: 100%;
  min-height: 400px;
  width: 100%;
  background: ${cardBackground};
  border-radius: 4px;
  border: 1px solid ${borderGray};
`;

const StyledEditable = styled(Editable)`
  padding: 1rem;
  height: 100%;
`;
const ToolbarSection = styled.div`
  display: flex;
  border-right: 1px solid ${fontWhite}20;
  line-height: 10px;
  &:not(:first-of-type) {
    margin-left: 1rem;
  }
`;

export const SharedUiTextEditor: FC<SharedUiTextEditorProps> = ({
  value = [],
  readonly,
  onChange,
  title,
  className
}) => {
  const { editor, renderLeaf, renderElement } = useTextEditor();

  const handleChange = (event: any) => {
    onChange && onChange(event);
  };
  /*Updating content fix*/
  editor.children = value;
  return (
    <StyledSharedUiTextEditor className={className}>
      {title && (
        <Typography sx={{ marginBottom: '10px' }} variant={'body2'}>
          {title}
        </Typography>
      )}
      <TextEditorWrapper>
        <Slate editor={editor} value={value} onChange={handleChange}>
          {!readonly && (
            <Toolbar>
              <ToolbarSection>
                <MarkButton format='bold' icon={<BoldIcon />} />
                <MarkButton format='italic' icon={<ItalicIcon />} />
                <MarkButton format='underline' icon={<UnderlineIcon />} />
                <MarkButton format='code' icon={<CodeIcon />} />
                <ColorButton />
              </ToolbarSection>
              <ToolbarSection>
                <BlockButton format='heading-one' icon={<HeaderOneIcon />} />
                <BlockButton format='heading-two' icon={<HeaderTwoIcon />} />
                <BlockButton format='block-quote' icon={<QuoteIcon />} />
              </ToolbarSection>
              <ToolbarSection>
                <BlockButton
                  format='numbered-list'
                  icon={<ListNumberedIcon />}
                />
                <BlockButton
                  format='bulleted-list'
                  icon={<ListBulletedIcon />}
                />
              </ToolbarSection>
              <ToolbarSection>
                <BlockButton format='left' icon={<AlignLeftIcon />} />
                <BlockButton format='center' icon={<AlignCenterIcon />} />
                <BlockButton format='right' icon={<AlignRightIcon />} />
                <BlockButton format='justify' icon={<AlignJustifyIcon />} />
              </ToolbarSection>
              <ToolbarSection>
                <LinkButton />
                <ImageButton />
              </ToolbarSection>
            </Toolbar>
          )}
          <StyledEditable
            readOnly={readonly}
            renderElement={renderElement}
            renderLeaf={renderLeaf}
            placeholder='Enter some text…'
            spellCheck
          />
        </Slate>
      </TextEditorWrapper>
    </StyledSharedUiTextEditor>
  );
};
