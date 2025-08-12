import { FC } from 'react';

/* eslint-disable-next-line */
export interface SharedUiProtectedElementProps {
  isAllowed: boolean;
}

export const SharedUiProtectedElement: FC<SharedUiProtectedElementProps> = ({
  isAllowed,
  children
}) => {
  return !isAllowed ? null : <div>{children}</div>;
};
