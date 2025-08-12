import { FC } from 'react';
import { ICommonProps } from '@skill-rocket-fe/shared/types';
import { Button } from '@mui/material';

export interface SharedUiButtonProps extends ICommonProps {
  label: string;
  onClick: () => void;
  color:
    | 'inherit'
    | 'primary'
    | 'secondary'
    | 'success'
    | 'error'
    | 'info'
    | 'warning';
  size?: 'small' | 'medium' | 'large';
  variant?: 'contained' | 'text' | 'outlined';
  fullWidth?: boolean;
  disabled?: boolean;
  disableElevation?: boolean;
  height?: string;
}

export const SharedUiButton: FC<SharedUiButtonProps> = ({
  label,
  onClick,
  disableElevation = true,
  color,
  size = 'medium',
  variant,
  fullWidth = false,
  disabled = false,
  className,
  height
}) => {
  return (
    <Button
      sx={{ height: height ?? '56px' }}
      className={className}
      onClick={onClick}
      disableElevation={disableElevation}
      color={color}
      size={size}
      variant={variant}
      fullWidth={fullWidth}
      disabled={disabled}
    >
      {label}
    </Button>
  );
};
