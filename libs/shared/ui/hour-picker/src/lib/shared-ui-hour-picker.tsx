import styled, { css } from 'styled-components';
import React, { FC } from 'react';
import {
  borderGray,
  cardBackground,
  disabledGray,
  fontWhite
} from '@skill-rocket-fe/shared/theme';
import { ISpotHour } from '@skill-rocket-fe/shared/types';
import { SharedUiButton } from '@skill-rocket-fe/shared/ui/button';
import { Typography } from '@mui/material';

export interface SharedUiHourPickerProps {
  hours: ISpotHour[];
  onSelect?: (hour: string, spotHourId?: number) => void;
  className?: string;
  onBookClick?: () => void;
  showBookButton?: boolean;
  disableBookButton?: boolean;
}

const StyledSharedUiHourPicker = styled.div`
  background-color: ${cardBackground};
  color: ${fontWhite};
  border: 1px solid ${borderGray};
  border-left: none;
  border-radius: 0 8px 8px 0;
  padding: 1rem;
  display: flex;
  flex-direction: column;
  min-height: 360px;
`;

const Hours = styled.div`
  height: 100%;
  display: grid;
  grid-gap: 10px;
  grid-template-columns: repeat(5, 1fr);
  grid-template-rows: repeat(5, 1fr);
  align-items: center;
  justify-items: center;
  font-size: 0.875rem;
`;

//TODO MOVE TO SHARED
const HourPill = styled.div<{ active?: boolean; disabled?: boolean }>`
  width: 80%;
  padding: 0.5rem;
  border: 1px solid ${borderGray};
  border-radius: 8px;
  display: flex;
  justify-content: center;
  user-select: none;

  &:hover {
    background-color: ${({ theme, disabled }) =>
      !disabled && `${theme.palette.primary.main}64`};
    border-color: ${({ theme, disabled }) =>
      !disabled && `${theme.palette.primary.main}64`};
    cursor: ${({ disabled }) => !disabled && 'pointer'};
  }

  ${({ disabled }) =>
    disabled &&
    css`
      color: ${disabledGray};
      border: 1px solid ${disabledGray};
      cursor: default;
      background-color: ${disabledGray};
    `}

  ${({ active, theme, disabled }) =>
    active &&
    !disabled &&
    css`
      background-color: ${theme.palette.primary.main}80;
      border: 1px solid ${theme.palette.primary.main}80;
    `}
`;

const BookButton = styled(SharedUiButton)`
  margin-top: 10px;
`;

const SecondaryTopography = styled(Typography)`
  color: ${({ theme }) => theme.palette.text.secondary};
`;

const NoHours = styled.div`
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
`;

export const SharedUiHourPicker: FC<SharedUiHourPickerProps> = ({
  hours,
  onSelect,
  className,
  onBookClick,
  showBookButton = false,
  disableBookButton
}) => {
  const handleSelect = (
    event: React.MouseEvent<HTMLDivElement, MouseEvent>,
    hour: ISpotHour
  ) => {
    !hour.disabled &&
      !hour.reserved &&
      onSelect &&
      onSelect(hour.value, hour?.spotHourId);
  };

  const handleSelectOnHover = (
    event: React.MouseEvent<HTMLDivElement, MouseEvent>,
    hour: ISpotHour
  ) => {
    if (event.buttons === 1) {
      !hour.disabled &&
        !hour.reserved &&
        onSelect &&
        onSelect(hour.value, hour?.spotHourId);
    }
  };

  return (
    <StyledSharedUiHourPicker className={className}>
      {hours.length > 0 ? (
        <Hours>
          {hours.map((hour, index) => (
            <HourPill
              key={`hour-pill-${index}`}
              active={hour.active}
              disabled={hour.disabled || hour.reserved}
              onMouseEnter={(event) => handleSelectOnHover(event, hour)}
              onClick={(event) => handleSelect(event, hour)}
            >
              {hour.value}
            </HourPill>
          ))}
        </Hours>
      ) : (
        <NoHours>
          <SecondaryTopography
            variant={'h6'}
            sx={{ textAlign: 'center', width: '80%' }}
          >
            The coach does not have any free spots on that day!
          </SecondaryTopography>
        </NoHours>
      )}
      {showBookButton && onBookClick && (
        <BookButton
          disabled={disableBookButton}
          label={'Book'}
          onClick={onBookClick}
          color={'secondary'}
          variant={'contained'}
        />
      )}
    </StyledSharedUiHourPicker>
  );
};
