// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-nocheck
import { useCallback, useMemo } from 'react';
import { withHistory } from 'slate-history';
import {
  createEditor,
  Editor,
  Transforms,
  Element as SlateElement,
  BaseEditor,
  Range,
  Path,
  Node
} from 'slate';
import { ReactEditor, withReact } from 'slate-react';
import { Leaf } from '../components/renders/leaf';
import { Element } from '../components/renders/element';
import { fontWhite } from '@skill-rocket-fe/shared/theme';
import { withLinks } from '../plugins/withLinks';
import { withImages } from '../plugins/withImages';
import { withKeyCommands } from '../plugins/withKeyCommands';
import pipe from 'lodash/fp/pipe';

type CustomElement = { type: 'paragraph'; children: CustomText[] };
type CustomText = { text: string };

declare module 'slate' {
  interface CustomTypes {
    Editor: BaseEditor & ReactEditor;
    Element: CustomElement;
    Text: CustomText;
  }
}

export function useTextEditor() {
  const LIST_TYPES = ['numbered-list', 'bulleted-list'];
  const TEXT_ALIGN_TYPES = ['left', 'center', 'right', 'justify'];

  const renderElement = useCallback((props) => <Element {...props} />, []);
  const renderLeaf = useCallback((props) => <Leaf {...props} />, []);

  const createEditorWithPlugins = pipe(
    withReact,
    withHistory,
    withImages,
    withLinks,
    withKeyCommands
  );

  const editor = useMemo(() => createEditorWithPlugins(createEditor()), []);

  const toggleBlock = (editor: any, format: any) => {
    const isActive = isBlockActive(
      editor,
      format,
      TEXT_ALIGN_TYPES.includes(format) ? 'align' : 'type'
    );
    const isList = LIST_TYPES.includes(format);

    Transforms.unwrapNodes(editor, {
      match: (n) =>
        !Editor.isEditor(n) &&
        SlateElement.isElement(n) &&
        LIST_TYPES.includes(n.type) &&
        !TEXT_ALIGN_TYPES.includes(format),
      split: true
    });
    let newProperties: Partial<SlateElement>;
    if (TEXT_ALIGN_TYPES.includes(format)) {
      newProperties = {
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-ignore
        align: isActive ? undefined : format
      };
    } else {
      newProperties = {
        type: isActive ? 'paragraph' : isList ? 'list-item' : format
      };
    }
    Transforms.setNodes<SlateElement>(editor, newProperties);

    if (!isActive && isList) {
      const block = { type: format, children: [] };
      Transforms.wrapNodes(editor, block);
    }
  };

  const addMarkData = (editor: any, data: any) => {
    Editor.addMark(editor, data.format, data.value);
  };

  const activeMark = (editor: any, format: any) => {
    const defaultMarkData = {
      color: `${fontWhite}`
      /*     bgColor: 'black',
      fontSize: 'normal',
      fontFamily: 'sans'*/
    };
    const marks = Editor.marks(editor);
    const defaultValue = defaultMarkData[format];
    return marks?.[format] ?? defaultValue;
  };

  const toggleMark = (editor: any, format: any) => {
    const isActive = isMarkActive(editor, format);

    if (isActive) {
      Editor.removeMark(editor, format);
    } else {
      Editor.addMark(editor, format, true);
    }
  };

  const createLinkNode = (href: string, text: string) => ({
    type: 'link',
    href,
    children: [{ text }]
  });

  const insertLink = (editor: any, url: string | null) => {
    if (!url) return;
    const { selection } = editor;
    const link = createLinkNode(url, 'link');
    if (selection) {
      const [parent, parentPath] = Editor.parent(editor, selection.focus?.path);
      if (parent.type === 'link') {
        removeLink(editor);
      }

      //for image nodes, will be implemented later
      if (editor.isVoid(parent)) {
        Transforms.insertNodes(editor, renderParagraph([link]), {
          at: Path.next(parentPath),
          select: true
        });
      } else if (Range.isCollapsed(selection)) {
        Transforms.insertNodes(editor, link, { select: true });
      } else {
        Transforms.wrapNodes(editor, link, { split: true });
        Transforms.collapse(editor, { edge: 'end' });
      }
    } else {
      Transforms.insertNodes(editor, renderParagraph([link]));
    }
  };

  const createImageNode = (alt: string, src: string) => ({
    type: 'image',
    alt,
    src,
    children: [{ text: '' }]
  });

  const insertImage2 = (editor, url) => {
    if (!url) return;
    const img = createImageNode('EditorImage', url);

    Transforms.insertNodes(editor, img, { select: true });
    Transforms.insertNodes(editor, renderParagraph(), { mode: 'highest' });
  };

  const insertImage = (editor: any, url: string | null) => {
    if (!url) return;

    const { selection } = editor;
    const image = createImageNode('Image', url);

    //ReactEditor.focus(editor);

    if (selection) {
      const [parentNode, parentPath] = Editor.parent(
        editor,
        selection.focus?.path
      );

      if (editor.isVoid(parentNode) || Node.string(parentNode).length) {
        // Insert the new image node after the void node or a node with content
        Transforms.insertNodes(editor, image, {
          at: Path.next(parentPath),
          select: true
        });
      } else {
        // If the node is empty, replace it instead
        Transforms.removeNodes(editor, { at: parentPath });
        Transforms.insertNodes(editor, image, { at: parentPath, select: true });
      }
    } else {
      // Insert the new image node at the bottom of the Editor when selection
      // is falsey
      Transforms.insertNodes(editor, image, { select: true });
    }
  };

  const removeLink = (editor, opts = {}) => {
    Transforms.unwrapNodes(editor, {
      ...opts,
      match: (n) =>
        !Editor.isEditor(n) && SlateElement.isElement(n) && n.type === 'link'
    });
  };

  const isBlockActive = (editor: any, format: any, blockType = 'type') => {
    const { selection } = editor;
    if (!selection) return false;

    const [match] = Array.from(
      Editor.nodes(editor, {
        at: Editor.unhangRange(editor, selection),
        match: (n) =>
          !Editor.isEditor(n) &&
          SlateElement.isElement(n) &&
          n[blockType] === format
      })
    );

    return !!match;
  };

  const isMarkActive = (editor: any, format: any) => {
    const marks = Editor.marks(editor);

    return marks
      ? typeof marks[format] === 'string'
        ? marks[format] !== undefined
        : marks[format] === true
      : false;
  };

  const renderParagraph = (children = [{ text: '' }]) => ({
    type: 'paragraph',
    children
  });

  return {
    renderParagraph,
    renderElement,
    renderLeaf,
    editor,
    toggleBlock,
    toggleMark,
    isBlockActive,
    isMarkActive,
    addMarkData,
    activeMark,
    insertLink,
    insertImage,
    insertImage2,
    removeLink,
    createLinkNode,
    createImageNode,
    TEXT_ALIGN_TYPES
  };
}
