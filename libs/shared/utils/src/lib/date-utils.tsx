import dayjs from 'dayjs';

export const isDateSameDay = (date1: Date, date2: Date) => {
  return dayjs(date1).isSame(date2, 'day');
};
