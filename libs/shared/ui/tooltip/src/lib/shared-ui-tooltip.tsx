import { FC, ReactElement } from 'react';
import { Tooltip } from '@mui/material';

export interface SharedUiTooltipProps {
  children: ReactElement<any, any>;
  title: string;
}

export const SharedUiTooltip: FC<SharedUiTooltipProps> = ({
  children,
  title
}) => {
  return <Tooltip title={title}>{children}</Tooltip>;
};
