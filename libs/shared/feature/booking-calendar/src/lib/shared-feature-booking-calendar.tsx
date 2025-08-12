import styled from 'styled-components';
import { FC, useEffect, useState } from 'react';
import { SharedUiCalendar } from '@skill-rocket-fe/shared/ui/calendar';
import { SharedUiHourPicker } from '@skill-rocket-fe/shared/ui/hour-picker';
import dayjs from 'dayjs';
import { CalendarTileProperties } from 'react-calendar';
import _, {
  concat,
  filter,
  find,
  isEqual,
  set,
  some,
  sortBy,
  times
} from 'lodash';
import { isDateSameDay } from '@skill-rocket-fe/shared/utils';
import {
  ICoachSpot,
  ISelectedCoachSpot,
  ISpotHour
} from '@skill-rocket-fe/shared/types';
import { useTranslation } from 'react-i18next';
import { Typography } from '@mui/material';

/* eslint-disable-next-line */
export interface SharedFeatureBookingCalendarProps {
  selectedSpots: ISelectedCoachSpot[];
  availableSpots: ICoachSpot[];
  coachMode?: boolean;
  onSpotsChange?: (spots: ISelectedCoachSpot[]) => void;
  title?: string;
  className?: string;
  onBookClick?: () => void;
  showBookButton?: boolean;
  disableBookButton?: boolean;
}

const StyledSharedFeatureBookingCalendar = styled.div`
  display: flex;
  flex-direction: column;
`;

const AvailableTerms = styled.div`
  font-size: 10px;
  color: ${({ theme }) => `${theme.palette.success.main}`};
  display: flex;
  white-space: nowrap;
  justify-content: center;
`;

const CalendarWithHours = styled.div`
  display: flex;
`;

const StyledSharedUiHourPicker = styled(SharedUiHourPicker)`
  width: 100%;
`;

export const mapCoachSpotsToSelectedSpots = (
  coachSpots: ICoachSpot[]
): ISelectedCoachSpot[] => {
  const selectedSpots: ISelectedCoachSpot[] = [];

  coachSpots.forEach((spot) => {
    spot.hours.forEach((hour) => {
      selectedSpots.push({
        day: spot.day,
        hour: hour.value,
        reserved: hour.reserved ?? false
      });
    });
  });

  return selectedSpots;
};

export const mapSelectedSpotsToCoachSpots = (
  selectedSpots: ISelectedCoachSpot[]
): ICoachSpot[] => {
  return _(selectedSpots)
    .groupBy((item) => dayjs(item.day))
    .map((items, key) => ({
      day: dayjs(key).toDate(),
      hours: sortBy(
        items.map((item) => ({
          value: item.hour,
          reserved: item.reserved ?? false
        })),
        [
          (i) => {
            return +i.value.split(':')[0];
          }
        ]
      ).filter((hour) => !hour.reserved)
    }))
    .value()
    .filter((spot) => spot.hours.length > 0);
};

export const SharedFeatureBookingCalendar: FC<
  SharedFeatureBookingCalendarProps
> = ({
  selectedSpots,
  availableSpots,
  coachMode,
  onSpotsChange,
  title,
  className,
  onBookClick,
  showBookButton = false,
  disableBookButton = false
}) => {
  const { t } = useTranslation();
  /*For coach to set spots*/
  /*if coach mode show 24h*/
  const [hoursToShow, setHoursToShow] = useState<ISpotHour[]>([]);
  const [selectedDate, setSelectedDate] = useState<Date>(
    dayjs().add(1, 'day').hour(0).minute(0).second(0).millisecond(0).toDate()
  );
  /*For client to choose spots*/
  const [_selectedSpots, setSelectedSpots] =
    useState<ISelectedCoachSpot[]>(selectedSpots);

  useEffect(() => {
    if (selectedSpots && !isEqual(selectedSpots, _selectedSpots)) {
      setSelectedSpots(selectedSpots);
    }
  }, [selectedSpots]);

  useEffect(() => {
    onSpotsChange && onSpotsChange(_selectedSpots);
  }, [_selectedSpots]);

  useEffect(() => {
    if (coachMode) {
      initCoachCalendar();
    } else {
      updateUserCalendar();
    }
  }, []);

  useEffect(() => {
    if (coachMode) {
      updateCoachCalendar();
    } else {
      updateUserCalendar();
    }
  }, [selectedDate, _selectedSpots]);

  useEffect(() => {
    if (!coachMode) {
      updateUserCalendar();
    }
  }, [availableSpots]);

  const initCoachCalendar = () => {
    setHoursToShow(
      times(24, (n) => ({
        value: `${n}:00`,
        active: false,
        disabled: false,
        reserved: false
      })).filter((spotHour) =>
        isDateSameDay(selectedDate, dayjs().toDate())
          ? dayjs(spotHour.value, 'H:mm').isAfter(dayjs(), 'hour')
          : true
      )
    );
  };

  const updateUserCalendar = () => {
    const availableHours: ISpotHour[] = (
      find(availableSpots, (spot) => isDateSameDay(spot.day, selectedDate))
        ?.hours ?? []
    )
      .map((spotHour: ISpotHour) => ({
        ...spotHour,
        active: some(
          _selectedSpots,
          (spot) =>
            isDateSameDay(spot.day, selectedDate) &&
            spot.hour === spotHour.value
        )
      }))
      .filter((spotHour) =>
        isDateSameDay(selectedDate, dayjs().toDate())
          ? dayjs(spotHour.value, 'H:mm').isAfter(dayjs(), 'hour')
          : true
      );

    setHoursToShow(availableHours);
  };

  const updateCoachCalendar = () => {
    setHoursToShow(
      times(24, (n) => ({
        value: `${n}:00`,
        active: some(
          _selectedSpots,
          (spot) =>
            isDateSameDay(spot.day, selectedDate) && spot.hour === `${n}:00`
        ),
        disabled: false,
        reserved: some(
          _selectedSpots,
          (spot) =>
            isDateSameDay(spot.day, selectedDate) &&
            spot.reserved &&
            spot.hour === `${n}:00`
        )
      })).filter((spotHour) =>
        isDateSameDay(selectedDate, dayjs().toDate())
          ? dayjs(spotHour.value, 'H:mm').isAfter(dayjs(), 'hour')
          : true
      )
    );
  };

  const disabledDates = (props: CalendarTileProperties): boolean => {
    const { view, date } = props;
    if (view === 'month') {
      return dayjs(date).isBefore(dayjs(), 'day');
    } else if (view === 'year') {
      return dayjs(date).isBefore(dayjs(), 'month');
    } else {
      return false;
    }
  };

  const tileContent = (props: CalendarTileProperties): JSX.Element => {
    const { view, date } = props;

    if (coachMode) {
      if (!disabledDates(props)) {
        if (view === 'month') {
          //Make sure that disabled dates dont have available Spots label
          const availableTermsCount = _selectedSpots.filter((spot) =>
            isDateSameDay(date, dayjs().toDate())
              ? isDateSameDay(date, spot.day) &&
                dayjs(spot.hour, 'H:mm').isAfter(dayjs(), 'hour')
              : isDateSameDay(date, spot.day)
          ).length;

          return (
            <AvailableTerms>
              {availableTermsCount > 0 ? (
                <>
                  {availableTermsCount}{' '}
                  {availableTermsCount === 1
                    ? t('shared.spot')
                    : t('shared.spots')}
                </>
              ) : (
                <></>
              )}
            </AvailableTerms>
          );
        }
      }
      return <></>;
    } else {
      if (view === 'month') {
        const availableSpot = find(availableSpots, (spot: ICoachSpot) =>
          isDateSameDay(date, spot.day)
        );
        //Make sure that disabled dates dont have available Spots label
        if (availableSpot && !disabledDates(props)) {
          const availableTermsCount = filter(
            availableSpot.hours,
            (spotHour: ISpotHour) =>
              isDateSameDay(date, dayjs().toDate())
                ? dayjs(spotHour.value, 'H:mm').isAfter(dayjs(), 'hour') &&
                  !spotHour.reserved
                : !spotHour.reserved
          ).length;
          return (
            <AvailableTerms>
              {availableTermsCount > 0 ? (
                <>
                  {availableTermsCount}{' '}
                  {availableTermsCount === 1
                    ? t('shared.spot')
                    : t('shared.spots')}
                </>
              ) : (
                <></>
              )}
            </AvailableTerms>
          );
        }
      }
      return <></>;
    }
  };

  const onDateChange = (date: Date) => {
    const onlyDayDate = dayjs(date)
      .hour(0)
      .minute(0)
      .second(0)
      .millisecond(0)
      .toDate();
    setSelectedDate(onlyDayDate);
  };

  const handleHourSelect = (selectedHour: string, spotHourId?: number) => {
    const selectedSpot = find(
      _selectedSpots,
      ({ hour, day }) =>
        hour === selectedHour && isDateSameDay(day, selectedDate)
    );
    if (selectedSpot) {
      setSelectedSpots((prevState: any) =>
        prevState.filter((spot: any) => !isEqual(spot, selectedSpot))
      );

      setHoursToShow((prevState) =>
        prevState.map((spotHour) =>
          spotHour.value === selectedHour
            ? set(spotHour, 'active', false)
            : spotHour
        )
      );
    } else {
      setSelectedSpots((prevState: any) =>
        concat(prevState, {
          day: selectedDate,
          hour: selectedHour,
          id: spotHourId
        })
      );

      setHoursToShow((prevState) =>
        prevState.map((spotHour) =>
          spotHour.value === selectedHour
            ? set(spotHour, 'active', true)
            : spotHour
        )
      );
    }
  };

  return (
    <StyledSharedFeatureBookingCalendar className={className}>
      {title && (
        <Typography sx={{ marginBottom: '10px' }} variant={'body2'}>
          {title}
        </Typography>
      )}
      <CalendarWithHours>
        <SharedUiCalendar
          onChange={onDateChange}
          value={selectedDate}
          disabledDates={disabledDates}
          tileContent={tileContent}
        />
        <StyledSharedUiHourPicker
          disableBookButton={disableBookButton}
          showBookButton={showBookButton}
          onBookClick={onBookClick}
          hours={hoursToShow}
          onSelect={handleHourSelect}
        />
      </CalendarWithHours>
    </StyledSharedFeatureBookingCalendar>
  );
};
