import React, { useRef } from 'react';
import {
  TouchableOpacity,
  Text,
  View,
  ViewStyle,
  TextStyle,
  Animated,
} from 'react-native';
import { useTheme } from '../../../theme';
import { CalendarDayProps, CalendarSize } from './types';

export function CalendarDay({
  date,
  isSelected,
  isToday,
  isDisabled,
  isRangeStart,
  isRangeEnd,
  isInRange,
  events,
  size,
  onPress,
}: CalendarDayProps) {
  const { colors, borderRadius, fontSize: themeFontSize } = useTheme();
  const scaleAnim = useRef(new Animated.Value(1)).current;

  if (!date) {
    return <View style={getEmptyCellStyle(size)} />;
  }

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.9,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      friction: 3,
      useNativeDriver: true,
    }).start();
  };

  const handlePress = () => {
    if (isDisabled) return;
    onPress(date);
  };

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

  const getFontSize = (): number => {
    switch (size) {
      case 'sm':
        return themeFontSize.sm;
      case 'lg':
        return themeFontSize.lg;
      default:
        return themeFontSize.md;
    }
  };

  const getBackgroundColor = (): string => {
    if (isSelected || isRangeStart || isRangeEnd) return colors.primary;
    if (isInRange) return colors.primary + '20';
    return 'transparent';
  };

  const getTextColor = (): string => {
    if (isDisabled) return colors.textSecondary;
    if (isSelected || isRangeStart || isRangeEnd) return '#FFFFFF';
    if (isToday) return colors.primary;
    if (isInRange) return colors.primary;
    return colors.text;
  };

  const getBorderRadius = (): number => {
    if (isInRange && !isRangeStart && !isRangeEnd) return 0;
    return borderRadius.full;
  };

  const cellSize = getCellSize();

  const cellStyle: ViewStyle = {
    width: cellSize,
    height: cellSize,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: getBackgroundColor(),
    borderRadius: getBorderRadius(),
    borderWidth: isToday && !isSelected && !isRangeStart && !isRangeEnd ? 1.5 : 0,
    borderColor: isToday ? colors.primary : 'transparent',
    opacity: isDisabled ? 0.4 : 1,
  };

  const textStyle: TextStyle = {
    fontSize: getFontSize(),
    fontWeight: isSelected || isToday ? '600' : '400',
    color: getTextColor(),
  };

  const eventDotStyle: ViewStyle = {
    position: 'absolute',
    bottom: 4,
    flexDirection: 'row',
    gap: 2,
  };

  const renderEventDots = () => {
    if (events.length === 0) return null;
    const displayEvents = events.slice(0, 3);

    return (
      <View style={eventDotStyle}>
        {displayEvents.map((event, index) => (
          <View
            key={index}
            style={{
              width: 4,
              height: 4,
              borderRadius: borderRadius.full,
              backgroundColor: event.color || colors.primary,
            }}
          />
        ))}
      </View>
    );
  };

  return (
    <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
      <TouchableOpacity
        style={cellStyle}
        onPress={handlePress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        disabled={isDisabled}
        activeOpacity={0.7}
      >
        <Text style={textStyle}>{date.getDate()}</Text>
        {renderEventDots()}
      </TouchableOpacity>
    </Animated.View>
  );
}

function getEmptyCellStyle(size: CalendarSize): ViewStyle {
  const cellSize = size === 'sm' ? 32 : size === 'lg' ? 52 : 44;
  return {
    width: cellSize,
    height: cellSize,
  };
}
