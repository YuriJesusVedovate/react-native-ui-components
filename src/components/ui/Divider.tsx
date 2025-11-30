import React from 'react';
import { View, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { useTheme } from '../../theme';

type DividerSpacing = 'sm' | 'md' | 'lg';

interface DividerProps {
  spacing?: DividerSpacing;
  label?: string;
  style?: ViewStyle;
}

export function Divider({ spacing: spacingProp = 'md', label, style }: DividerProps) {
  const { colors, spacing, fontSize } = useTheme();

  const getSpacing = (): number => {
    switch (spacingProp) {
      case 'sm':
        return spacing.sm;
      case 'lg':
        return spacing.lg;
      default:
        return spacing.md;
    }
  };

  const containerStyle: ViewStyle = {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: getSpacing(),
  };

  const lineStyle: ViewStyle = {
    flex: 1,
    height: 1,
    backgroundColor: colors.border,
  };

  const labelStyle: TextStyle = {
    color: colors.textSecondary,
    fontSize: fontSize.sm,
    marginHorizontal: spacing.sm,
  };

  if (label) {
    return (
      <View style={[containerStyle, style]}>
        <View style={lineStyle} />
        <Text style={labelStyle}>{label}</Text>
        <View style={lineStyle} />
      </View>
    );
  }

  return <View style={[{ height: 1, backgroundColor: colors.border, marginVertical: getSpacing() }, style]} />;
}
