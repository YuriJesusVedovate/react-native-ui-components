import React from 'react';
import { View, Text, TouchableOpacity, ViewStyle, TextStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../../theme';
import { CalendarHeaderProps } from './types';
import { formatMonthYear } from './utils';

export function CalendarHeader({
  currentDate,
  onPrevMonth,
  onNextMonth,
  size,
}: CalendarHeaderProps) {
  const { colors, spacing, fontSize: themeFontSize } = useTheme();

  const getFontSize = (): number => {
    switch (size) {
      case 'sm':
        return themeFontSize.md;
      case 'lg':
        return themeFontSize.xl;
      default:
        return themeFontSize.lg;
    }
  };

  const getIconSize = (): number => {
    switch (size) {
      case 'sm':
        return 20;
      case 'lg':
        return 28;
      default:
        return 24;
    }
  };

  const getButtonSize = (): number => {
    switch (size) {
      case 'sm':
        return 32;
      case 'lg':
        return 48;
      default:
        return 40;
    }
  };

  const containerStyle: ViewStyle = {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xs,
    marginBottom: spacing.md,
  };

  const titleStyle: TextStyle = {
    fontSize: getFontSize(),
    fontWeight: '600',
    color: colors.text,
  };

  const buttonSize = getButtonSize();
  const buttonStyle: ViewStyle = {
    width: buttonSize,
    height: buttonSize,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: buttonSize / 2,
  };

  return (
    <View style={containerStyle}>
      <TouchableOpacity
        style={buttonStyle}
        onPress={onPrevMonth}
        activeOpacity={0.7}
      >
        <Ionicons
          name="chevron-back"
          size={getIconSize()}
          color={colors.text}
        />
      </TouchableOpacity>

      <Text style={titleStyle}>{formatMonthYear(currentDate)}</Text>

      <TouchableOpacity
        style={buttonStyle}
        onPress={onNextMonth}
        activeOpacity={0.7}
      >
        <Ionicons
          name="chevron-forward"
          size={getIconSize()}
          color={colors.text}
        />
      </TouchableOpacity>
    </View>
  );
}
