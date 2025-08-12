export const withImages = (editor: any) => {
  const { isVoid } = editor;

  editor.isVoid = (element: any) =>
    element.type === 'image' ? true : isVoid(element);

  return editor;
};
