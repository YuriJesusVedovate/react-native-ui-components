import React, { useState, useCallback } from 'react';
import { View, ViewStyle } from 'react-native';
import { useTheme } from '../../../theme';
import { CalendarProps } from './types';
import { CalendarHeader } from './CalendarHeader';
import { CalendarGrid } from './CalendarGrid';
import { addMonths, isSameDay } from './utils';

export function Calendar({
  mode = 'single',
  selectedDate,
  selectedRange,
  selectedDates,
  onDateSelect,
  onRangeSelect,
  onMultipleSelect,
  onMonthChange,
  minDate,
  maxDate,
  disabledDates,
  events,
  size = 'md',
  style,
}: CalendarProps) {
  const { colors, spacing, borderRadius } = useTheme();
  const [viewDate, setViewDate] = useState<Date>(
    selectedDate ||
      selectedRange?.start ||
      (selectedDates && selectedDates[0]) ||
      new Date()
  );

  const handlePrevMonth = useCallback(() => {
    const newDate = addMonths(viewDate, -1);
    setViewDate(newDate);
    onMonthChange?.(newDate);
  }, [viewDate, onMonthChange]);

  const handleNextMonth = useCallback(() => {
    const newDate = addMonths(viewDate, 1);
    setViewDate(newDate);
    onMonthChange?.(newDate);
  }, [viewDate, onMonthChange]);

  const handleDayPress = useCallback(
    (date: Date) => {
      switch (mode) {
        case 'single':
          onDateSelect?.(date);
          break;

        case 'range':
          if (!selectedRange?.start || selectedRange?.end) {
            onRangeSelect?.({ start: date, end: date });
          } else {
            const start = selectedRange.start;
            if (date < start) {
              onRangeSelect?.({ start: date, end: start });
            } else {
              onRangeSelect?.({ start, end: date });
            }
          }
          break;

        case 'multiple':
          const currentDates = selectedDates || [];
          const exists = currentDates.some((d) => isSameDay(d, date));
          if (exists) {
            onMultipleSelect?.(currentDates.filter((d) => !isSameDay(d, date)));
          } else {
            onMultipleSelect?.([...currentDates, date]);
          }
          break;
      }
    },
    [mode, selectedRange, selectedDates, onDateSelect, onRangeSelect, onMultipleSelect]
  );

  const getCalendarWidth = (): number => {
    const cellSize = size === 'sm' ? 32 : size === 'lg' ? 52 : 44;
    return cellSize * 7;
  };

  const containerStyle: ViewStyle = {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    width: getCalendarWidth() + spacing.md * 2,
  };

  return (
    <View style={[containerStyle, style]}>
      <CalendarHeader
        currentDate={viewDate}
        onPrevMonth={handlePrevMonth}
        onNextMonth={handleNextMonth}
        size={size}
      />

      <CalendarGrid
        currentDate={viewDate}
        mode={mode}
        selectedDate={selectedDate}
        selectedRange={selectedRange}
        selectedDates={selectedDates}
        minDate={minDate}
        maxDate={maxDate}
        disabledDates={disabledDates}
        events={events}
        size={size}
        onDayPress={handleDayPress}
      />
    </View>
  );
}
