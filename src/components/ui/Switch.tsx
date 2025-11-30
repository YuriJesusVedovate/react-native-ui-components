import React from 'react';
import { View, Text, Switch as RNSwitch, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { useTheme } from '../../theme';

interface SwitchProps {
  value: boolean;
  onValueChange: (value: boolean) => void;
  label?: string;
  disabled?: boolean;
  style?: ViewStyle;
}

export function Switch({ value, onValueChange, label, disabled = false, style }: SwitchProps) {
  const { colors, spacing, fontSize } = useTheme();

  const containerStyle: ViewStyle = {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: label ? 'space-between' : 'flex-start',
    opacity: disabled ? 0.5 : 1,
  };

  const labelStyle: TextStyle = {
    color: colors.text,
    fontSize: fontSize.md,
    flex: 1,
    marginRight: spacing.sm,
  };

  return (
    <View style={[containerStyle, style]}>
      {label && <Text style={labelStyle}>{label}</Text>}
      <RNSwitch
        value={value}
        onValueChange={onValueChange}
        disabled={disabled}
        trackColor={{ false: colors.border, true: colors.primary + '60' }}
        thumbColor={value ? colors.primary : colors.textSecondary}
        ios_backgroundColor={colors.border}
      />
    </View>
  );
}
