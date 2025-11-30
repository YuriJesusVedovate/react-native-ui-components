import React from 'react';
import { View, Text, ViewStyle, TextStyle } from 'react-native';
import { useTheme } from '../../../theme';
import { CalendarGridProps, CalendarEvent } from './types';
import { CalendarDay } from './CalendarDay';
import {
  WEEKDAYS,
  getMonthDays,
  isSameDay,
  isToday,
  isDateDisabled,
  isDateInRange,
} from './utils';

export function CalendarGrid({
  currentDate,
  mode,
  selectedDate,
  selectedRange,
  selectedDates,
  minDate,
  maxDate,
  disabledDates,
  events = [],
  size,
  onDayPress,
}: CalendarGridProps) {
  const { colors, spacing, fontSize: themeFontSize } = useTheme();

  const days = getMonthDays(currentDate.getFullYear(), currentDate.getMonth());

  const getCellSize = (): number => {
    switch (size) {
      case 'sm':
        return 32;
      case 'lg':
        return 52;
      default:
        return 44;
    }
  };

  const getWeekdayFontSize = (): number => {
    switch (size) {
      case 'sm':
        return themeFontSize.xs;
      case 'lg':
        return themeFontSize.md;
      default:
        return themeFontSize.sm;
    }
  };

  const cellSize = getCellSize();

  const isSelected = (date: Date): boolean => {
    if (mode === 'single' && selectedDate) {
      return isSameDay(date, selectedDate);
    }
    if (mode === 'multiple' && selectedDates) {
      return selectedDates.some((d) => isSameDay(d, date));
    }
    if (mode === 'range' && selectedRange) {
      const { start, end } = selectedRange;
      if (start && isSameDay(date, start)) return true;
      if (end && isSameDay(date, end)) return true;
    }
    return false;
  };

  const isRangeStart = (date: Date): boolean => {
    if (mode !== 'range' || !selectedRange?.start) return false;
    return isSameDay(date, selectedRange.start);
  };

  const isRangeEnd = (date: Date): boolean => {
    if (mode !== 'range' || !selectedRange?.end) return false;
    return isSameDay(date, selectedRange.end);
  };

  const isInRange = (date: Date): boolean => {
    if (mode !== 'range' || !selectedRange?.start || !selectedRange?.end) {
      return false;
    }
    return isDateInRange(date, selectedRange.start, selectedRange.end);
  };

  const getEventsForDate = (date: Date): CalendarEvent[] => {
    return events.filter((event) => isSameDay(event.date, date));
  };

  const weekdayHeaderStyle: ViewStyle = {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: spacing.sm,
  };

  const weekdayTextStyle: TextStyle = {
    width: cellSize,
    textAlign: 'center',
    fontSize: getWeekdayFontSize(),
    fontWeight: '500',
    color: colors.textSecondary,
  };

  const gridStyle: ViewStyle = {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-start',
  };

  return (
    <View>
      <View style={weekdayHeaderStyle}>
        {WEEKDAYS.map((day) => (
          <Text key={day} style={weekdayTextStyle}>
            {day}
          </Text>
        ))}
      </View>

      <View style={gridStyle}>
        {days.map((date, index) => (
          <CalendarDay
            key={index}
            date={date}
            isSelected={date ? isSelected(date) : false}
            isToday={date ? isToday(date) : false}
            isDisabled={
              date ? isDateDisabled(date, minDate, maxDate, disabledDates) : true
            }
            isRangeStart={date ? isRangeStart(date) : false}
            isRangeEnd={date ? isRangeEnd(date) : false}
            isInRange={date ? isInRange(date) : false}
            events={date ? getEventsForDate(date) : []}
            size={size}
            onPress={onDayPress}
          />
        ))}
      </View>
    </View>
  );
}
