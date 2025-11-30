import React from 'react';
import { View, Image, Text, StyleSheet, ViewStyle, TextStyle, ImageSourcePropType } from 'react-native';
import { useTheme } from '../../theme';

type AvatarSize = 'sm' | 'md' | 'lg';

interface AvatarProps {
  source?: ImageSourcePropType;
  name?: string;
  size?: AvatarSize;
  style?: ViewStyle;
}

export function Avatar({ source, name, size = 'md', style }: AvatarProps) {
  const { colors, borderRadius, fontSize } = useTheme();

  const getSize = (): number => {
    switch (size) {
      case 'sm':
        return 32;
      case 'lg':
        return 56;
      default:
        return 40;
    }
  };

  const getFontSize = (): number => {
    switch (size) {
      case 'sm':
        return fontSize.sm;
      case 'lg':
        return fontSize.xl;
      default:
        return fontSize.md;
    }
  };

  const getInitials = (name: string): string => {
    const parts = name.trim().split(' ');
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
    }
    return name.slice(0, 2).toUpperCase();
  };

  const dimension = getSize();

  const containerStyle: ViewStyle = {
    width: dimension,
    height: dimension,
    borderRadius: dimension / 2,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  };

  const imageStyle = {
    width: dimension,
    height: dimension,
  };

  const textStyle: TextStyle = {
    color: '#FFFFFF',
    fontSize: getFontSize(),
    fontWeight: '600',
  };

  if (source) {
    return (
      <View style={[containerStyle, style]}>
        <Image source={source} style={imageStyle} resizeMode="cover" />
      </View>
    );
  }

  return (
    <View style={[containerStyle, style]}>
      <Text style={textStyle}>{name ? getInitials(name) : '?'}</Text>
    </View>
  );
}
