import React from 'react';
import { StyleProp, StyleSheet, Text, TouchableOpacity, ViewStyle } from 'react-native';
import { decentTheme } from '../../theme/decentTheme';

export const DecentButton = ({
  title,
  onPress,
  icon,
  variant = 'primary',
  style,
}: {
  title: string;
  onPress?: () => void;
  icon?: React.ReactNode;
  variant?: 'primary' | 'outline';
  style?: StyleProp<ViewStyle>;
}) => {
  const isOutline = variant === 'outline';
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.85}
      style={[styles.base, isOutline ? styles.outline : styles.primary, style]}
    >
      {icon ? (
        <>
          {icon}
          <Text style={[styles.text, isOutline && styles.textOutline]}>{title}</Text>
        </>
      ) : (
        <Text style={[styles.text, isOutline && styles.textOutline]}>{title}</Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  base: {
    height: 46,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 8,
  },
  primary: {
    backgroundColor: decentTheme.colors.pink,
  },
  outline: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: decentTheme.colors.borderStrong,
  },
  text: {
    color: decentTheme.colors.text,
    fontWeight: '800',
    fontSize: 14,
    letterSpacing: 0.2,
  },
  textOutline: {
    color: decentTheme.colors.text,
  },
});
