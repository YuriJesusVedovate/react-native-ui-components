import React from 'react';
import { ActivityIndicator, View, ViewStyle } from 'react-native';
import { useTheme } from '../../theme';

type SpinnerSize = 'sm' | 'md' | 'lg';

interface SpinnerProps {
  size?: SpinnerSize;
  color?: string;
  style?: ViewStyle;
}

export function Spinner({ size = 'md', color, style }: SpinnerProps) {
  const { colors } = useTheme();

  const getSize = (): 'small' | 'large' => {
    switch (size) {
      case 'sm':
        return 'small';
      case 'lg':
        return 'large';
      default:
        return 'small';
    }
  };

  const getScale = (): number => {
    switch (size) {
      case 'sm':
        return 0.8;
      case 'lg':
        return 1.5;
      default:
        return 1;
    }
  };

  return (
    <View style={[{ transform: [{ scale: getScale() }] }, style]}>
      <ActivityIndicator size={getSize()} color={color || colors.primary} />
    </View>
  );
}
