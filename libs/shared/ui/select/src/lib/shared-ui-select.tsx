import {
  MenuItem,
  OutlinedInput,
  Select,
  SelectProps,
  Typography
} from '@mui/material';
import { FC } from 'react';
import { ICommonProps } from '@skill-rocket-fe/shared/types';
import { formFieldHeight } from '@skill-rocket-fe/shared/theme';
import styled from 'styled-components';
import { intersectionWith } from 'lodash';

export interface ISelectOption {
  value: string;
  label: string;
}
/* eslint-disable-next-line */
export interface SharedUiSelectProps extends ICommonProps {
  options: ISelectOption[];
  value?: string | string[];
  width?: string;
  placeholder?: string;
  noOptionsText?: string;
  hasError?: boolean;
  disabled?: boolean;
  onChange: (value: string | string[]) => void;
  title?: string;
  multiple?: boolean;
}

const StyledSharedUiSelect = styled.div<{ width?: string }>`
  width: ${({ width }) => width ?? '100%'};
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  margin-bottom: 1rem;
  height: ${`${formFieldHeight}px`};
`;

const StyledSelect = styled(Select)<{ width?: string } & SelectProps>`
  width: ${({ width }) => width ?? '100%'};
  & input::placeholder {
    color: rgb(149, 149, 149);
    font-size: 14px;
  }
  & .MuiOutlinedInput-input {
    padding: 12px 16px;
    font-size: 14px;
  }
  & .MuiMenu-list {
    max-height: 300px;
  }
`;

const Placeholder = styled.div`
  color: #605f6a;
`;

export const SharedUiSelect: FC<SharedUiSelectProps> = ({
  width,
  className,
  placeholder,
  disabled,
  options,
  value,
  onChange,
  title,
  multiple = false
}) => {
  return (
    <StyledSharedUiSelect width={width} className='StyledSharedUiSelect'>
      {title && (
        <Typography sx={{ marginBottom: '10px' }} variant={'body2'}>
          {title}
        </Typography>
      )}
      <StyledSelect
        multiple={multiple}
        className={className}
        displayEmpty
        input={<OutlinedInput />}
        value={value}
        onChange={(e) => onChange(e.target.value as string | string[])}
        disabled={disabled}
        MenuProps={{
          style: {
            maxHeight: 400
          }
        }}
        placeholder={placeholder}
        renderValue={(selected) => {
          if (Array.isArray(selected) && multiple) {
            if (selected.length === 0) {
              return <Placeholder>{placeholder}</Placeholder>;
            } else {
              return intersectionWith(
                options,
                selected as string[],
                (val1: ISelectOption, val2: string) => val1.value === val2
              )
                .map((option) => option.label)
                .join(', ');
            }
          } else {
            if (selected === '') {
              return <Placeholder>{placeholder}</Placeholder>;
            } else {
              return options.find((option) => option.value === selected)?.label;
            }
          }
        }}
      >
        {options.map((option, index) => (
          <MenuItem key={index} value={option.value}>
            {option.label}
          </MenuItem>
        ))}
      </StyledSelect>
    </StyledSharedUiSelect>
  );
};
