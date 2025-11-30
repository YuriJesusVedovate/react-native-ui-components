import { ViewStyle } from 'react-native';

export type CalendarMode = 'single' | 'range' | 'multiple';
export type CalendarSize = 'sm' | 'md' | 'lg';

export interface CalendarEvent {
  date: Date;
  color?: string;
}

export interface DateRange {
  start: Date | null;
  end: Date | null;
}

export interface CalendarProps {
  mode?: CalendarMode;
  selectedDate?: Date | null;
  selectedRange?: DateRange;
  selectedDates?: Date[];
  onDateSelect?: (date: Date) => void;
  onRangeSelect?: (range: { start: Date; end: Date }) => void;
  onMultipleSelect?: (dates: Date[]) => void;
  onMonthChange?: (date: Date) => void;
  minDate?: Date;
  maxDate?: Date;
  disabledDates?: Date[];
  events?: CalendarEvent[];
  size?: CalendarSize;
  style?: ViewStyle;
}

export interface CalendarDayProps {
  date: Date | null;
  isSelected: boolean;
  isToday: boolean;
  isDisabled: boolean;
  isRangeStart: boolean;
  isRangeEnd: boolean;
  isInRange: boolean;
  events: CalendarEvent[];
  size: CalendarSize;
  onPress: (date: Date) => void;
}

export interface CalendarHeaderProps {
  currentDate: Date;
  onPrevMonth: () => void;
  onNextMonth: () => void;
  size: CalendarSize;
}

export interface CalendarGridProps {
  currentDate: Date;
  mode: CalendarMode;
  selectedDate?: Date | null;
  selectedRange?: DateRange;
  selectedDates?: Date[];
  minDate?: Date;
  maxDate?: Date;
  disabledDates?: Date[];
  events?: CalendarEvent[];
  size: CalendarSize;
  onDayPress: (date: Date) => void;
}
