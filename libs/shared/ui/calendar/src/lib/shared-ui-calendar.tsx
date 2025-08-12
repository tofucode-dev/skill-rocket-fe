import styled from 'styled-components';
import Calendar, { CalendarTileProperties } from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import { FC } from 'react';
import {
  borderGray,
  cardBackground,
  defaultFont,
  fontWhite
} from '@skill-rocket-fe/shared/theme';

/* eslint-disable-next-line */
export interface SharedUiCalendarProps {
  value?: Date;
  onChange?: (date: Date) => void;
  disabledDates?: (props: CalendarTileProperties) => boolean;
  tileContent?: (props: CalendarTileProperties) => JSX.Element;
}

const CalendarContainer = styled.div`
  width: 100%;
  /*Calendar Container*/
  & .react-calendar {
    width: 100%;
    min-height: 360px;
    background-color: ${cardBackground};
    color: ${fontWhite};
    border-radius: 8px 0 0 8px;
    border-color: ${borderGray};
    padding: 1rem;
    /*Navigation container*/
    &__navigation {
      /*Navigation buttons*/
      button {
        margin: 0 0.5rem;
        border-radius: 8px;

        &:disabled {
          background-color: transparent;
        }

        &:hover,
        &:active,
        &:focus {
          &:not(:disabled) {
            background-color: ${({ theme }) =>
              `${theme.palette.primary.main}64`};
          }
        }
      }
      /*Navigation label*/
      &__label__labelText {
        color: ${({ theme }) => `${theme.palette.secondary.main}`};
        font-size: 1rem;
        font-family: ${defaultFont};
      }
      /*Navigation arrows*/
      &__arrow {
        color: ${({ theme }) => `${theme.palette.secondary.main} !important`};
        font-size: 1.5rem;
      }
    }
    /*Tiles*/
    &__tile {
      border-radius: 8px;
      font-family: ${defaultFont};
      height: 50px;
      padding: 5px;

      &:disabled {
        background: none;
        color: rgba(117, 117, 117, 0.3);
      }
      &:not(:disabled) {
        &:hover {
          background-color: ${({ theme }) => `${theme.palette.primary.main}48`};
        }
      }
      /*Now*/
      &--now {
        background-color: transparent;
        border: 1px solid ${({ theme }) => `${theme.palette.info.dark}`};
      }
      /*Active/Selected*/
      &--active,
      &:active,
      &:focus {
        &:not(:disabled) {
          background-color: ${({ theme }) => `${theme.palette.primary.main}80`};
        }
      }
      /*different from today*/
      &--hasActive {
        background-color: transparent;
        border: transparent;
      }
    }
    &__month-view {
      &__days {
        &__day {
          &--weekend {
            &:not(.react-calendar__month-view__days__day--neighboringMonth):not(:disabled) {
              color: ${({ theme }) => `${theme.palette.secondary.main}`};
            }
            &.react-calendar__month-view__days__day--neighboringMonth:not(:disabled) {
              color: ${({ theme }) => `${theme.palette.secondary.main}80`};
            }
          }
          &--neighboringMonth:not(.react-calendar__month-view__days__day--weekend):not(:disabled) {
            color: ${fontWhite}84;
          }
        }
      }
      &__weekdays {
        margin-bottom: 1rem;
        font-family: ${defaultFont};
        &__weekday {
          abbr {
            font-size: 0.8rem;
            text-decoration: none;
          }
        }
      }
    }
  }
`;

export const SharedUiCalendar: FC<SharedUiCalendarProps> = ({
  value,
  onChange,
  tileContent,
  disabledDates
}) => {
  const handleChange = (value: Date) => {
    onChange && onChange(value);
  };

  return (
    <CalendarContainer>
      <Calendar
        value={value}
        onChange={(value: Date) => handleChange(value)}
        minDetail='year'
        tileDisabled={disabledDates}
        tileContent={tileContent}
      />
    </CalendarContainer>
  );
};
