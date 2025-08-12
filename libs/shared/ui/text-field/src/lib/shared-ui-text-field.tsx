import styled from 'styled-components';
import { FC } from 'react';
import { ICommonProps } from '@skill-rocket-fe/shared/types';
import {
  InputAdornment,
  TextField,
  TextFieldProps,
  Typography
} from '@mui/material';
import { formFieldHeight } from '@skill-rocket-fe/shared/theme';

/* eslint-disable-next-line */
export interface SharedUiTextFieldProps extends ICommonProps {
  value?: string;
  width?: string;
  placeholder?: string;
  hasError?: boolean;
  disabled?: boolean;
  onChange: (value: string) => void;
  title?: string;
  type?: 'text' | 'password' | 'number';
  cash?: boolean;
  error?: string;
}

const StyledTextField = styled(TextField)<
  { width?: string; type?: string } & TextFieldProps
>`
  width: ${({ width }) => width ?? '100%'};
  & input::placeholder {
    color: rgb(149, 149, 149);
    font-size: 14px;
  }
  & .MuiOutlinedInput-input {
    padding: ${({ type }) =>
      type === 'number' ? '12px 8px 12px 16px' : '12px 16px'};
    font-size: 14px;
  }
`;

const StyledInputAdornment = styled(InputAdornment)`
  font-size: 14px;
`;

const StyledSharedUiTextField = styled.div<{ width?: string }>`
  width: ${({ width }) => width ?? '100%'};
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  margin-bottom: 1rem;
  min-height: ${`${formFieldHeight}px`};
`;

export const SharedUiTextField: FC<SharedUiTextFieldProps> = ({
  width,
  className,
  value,
  onChange,
  disabled = false,
  placeholder,
  title,
  type = 'text',
  cash,
  hasError,
  error
}) => {
  return (
    <StyledSharedUiTextField width={width}>
      {title && (
        <Typography sx={{ marginBottom: '10px' }} variant={'body2'}>
          {title}
        </Typography>
      )}
      <StyledTextField
        InputProps={{
          endAdornment: cash ? (
            <StyledInputAdornment position='end'>€/h</StyledInputAdornment>
          ) : null
        }}
        size={'medium'}
        className={className}
        value={value}
        onChange={(e) => onChange(e.target.value as string)}
        variant='outlined'
        disabled={disabled}
        placeholder={placeholder}
        type={type}
        error={hasError}
        helperText={error}
      />
    </StyledSharedUiTextField>
  );
};
