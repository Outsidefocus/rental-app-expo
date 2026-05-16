// src/components/common/index.tsx
import React, { useRef } from 'react';
import {
  View, Text, TouchableOpacity, TextInput, ActivityIndicator,
  StyleSheet, ViewStyle, TextStyle, Animated, Pressable,
} from 'react-native';
import { useTheme } from '../../hooks/useTheme';
import { Ionicons } from '@expo/vector-icons';

// ─── Button ──────────────────────────────────────────────────────────────────
interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  disabled?: boolean;
  icon?: keyof typeof Ionicons.glyphMap;
  style?: ViewStyle;
}

export const Button: React.FC<ButtonProps> = ({
  title, onPress, variant = 'primary', size = 'md',
  loading, disabled, icon, style,
}) => {
  const { colors, radius } = useTheme();
  const scale = useRef(new Animated.Value(1)).current;

  const onPressIn = () => Animated.spring(scale, { toValue: 0.96, useNativeDriver: true, speed: 50 }).start();
  const onPressOut = () => Animated.spring(scale, { toValue: 1, useNativeDriver: true, speed: 50 }).start();

  const bgMap = {
    primary: colors.primary,
    secondary: colors.surface,
    ghost: 'transparent',
    danger: colors.error,
  };
  const textMap = {
    primary: '#FFF8F2',
    secondary: colors.text,
    ghost: colors.primary,
    danger: '#FFF8F2',
  };
  const heightMap = { sm: 40, md: 52, lg: 60 };
  const fontMap = { sm: 14, md: 16, lg: 17 };

  return (
    <Animated.View style={{ transform: [{ scale }] }}>
      <Pressable
        onPress={onPress}
        onPressIn={onPressIn}
        onPressOut={onPressOut}
        disabled={disabled || loading}
        style={[
          {
            backgroundColor: bgMap[variant],
            height: heightMap[size],
            borderRadius: radius.lg,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            paddingHorizontal: 24,
            opacity: disabled ? 0.5 : 1,
            borderWidth: variant === 'secondary' ? 1 : 0,
            borderColor: colors.border,
          },
          style,
        ]}
      >
        {loading ? (
          <ActivityIndicator color={textMap[variant]} size="small" />
        ) : (
          <>
            {icon && <Ionicons name={icon} size={18} color={textMap[variant]} style={{ marginRight: 8 }} />}
            <Text style={{ color: textMap[variant], fontSize: fontMap[size], fontWeight: '700', letterSpacing: 0.3 }}>
              {title}
            </Text>
          </>
        )}
      </Pressable>
    </Animated.View>
  );
};

// ─── Input ───────────────────────────────────────────────────────────────────
interface InputProps {
  label?: string;
  placeholder?: string;
  value: string;
  onChangeText: (text: string) => void;
  secureTextEntry?: boolean;
  keyboardType?: 'default' | 'email-address' | 'numeric' | 'phone-pad';
  icon?: keyof typeof Ionicons.glyphMap;
  rightIcon?: keyof typeof Ionicons.glyphMap;
  onRightIconPress?: () => void;
  error?: string;
  style?: ViewStyle;
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
}

export const Input: React.FC<InputProps> = ({
  label, placeholder, value, onChangeText, secureTextEntry,
  keyboardType = 'default', icon, rightIcon, onRightIconPress,
  error, style, autoCapitalize = 'sentences',
}) => {
  const { colors, radius } = useTheme();
  const [focused, setFocused] = React.useState(false);

  return (
    <View style={[{ marginBottom: 16 }, style]}>
      {label && (
        <Text style={{ color: colors.textSecondary, fontSize: 13, fontWeight: '600', marginBottom: 8, letterSpacing: 0.5 }}>
          {label.toUpperCase()}
        </Text>
      )}
      <View style={[
        {
          flexDirection: 'row',
          alignItems: 'center',
          backgroundColor: colors.inputBg,
          borderRadius: radius.md,
          borderWidth: 1.5,
          borderColor: error ? colors.error : focused ? colors.primary : colors.border,
          paddingHorizontal: 16,
          height: 54,
        },
      ]}>
        {icon && <Ionicons name={icon} size={18} color={focused ? colors.primary : colors.textMuted} style={{ marginRight: 10 }} />}
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={colors.textMuted}
          secureTextEntry={secureTextEntry}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={{ flex: 1, color: colors.text, fontSize: 15 }}
        />
        {rightIcon && (
          <TouchableOpacity onPress={onRightIconPress}>
            <Ionicons name={rightIcon} size={20} color={colors.textMuted} />
          </TouchableOpacity>
        )}
      </View>
      {error && <Text style={{ color: colors.error, fontSize: 12, marginTop: 4 }}>{error}</Text>}
    </View>
  );
};

// ─── Skeleton ────────────────────────────────────────────────────────────────
interface SkeletonProps {
  width?: number | string;
  height?: number;
  borderRadius?: number;
  style?: ViewStyle;
}

export const Skeleton: React.FC<SkeletonProps> = ({ width = '100%', height = 16, borderRadius = 8, style }) => {
  const { colors } = useTheme();
  const anim = useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(anim, { toValue: 1, duration: 800, useNativeDriver: true }),
        Animated.timing(anim, { toValue: 0, duration: 800, useNativeDriver: true }),
      ])
    ).start();
  }, []);

  const opacity = anim.interpolate({ inputRange: [0, 1], outputRange: [0.4, 0.8] });

  return (
    <Animated.View style={[
      { width: width as any, height, borderRadius, backgroundColor: colors.border, opacity },
      style,
    ]} />
  );
};

// ─── PropertyCardSkeleton ─────────────────────────────────────────────────────
export const PropertyCardSkeleton: React.FC = () => {
  const { colors, radius } = useTheme();
  return (
    <View style={{ backgroundColor: colors.card, borderRadius: radius.lg, marginBottom: 20, overflow: 'hidden' }}>
      <Skeleton height={200} borderRadius={0} />
      <View style={{ padding: 14 }}>
        <Skeleton height={18} width="75%" style={{ marginBottom: 8 }} />
        <Skeleton height={13} width="50%" style={{ marginBottom: 12 }} />
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <Skeleton height={16} width={80} />
          <Skeleton height={16} width={60} />
        </View>
      </View>
    </View>
  );
};

// ─── Badge ───────────────────────────────────────────────────────────────────
interface BadgeProps {
  label: string;
  color?: string;
  textColor?: string;
  style?: ViewStyle;
}
export const Badge: React.FC<BadgeProps> = ({ label, color, textColor = '#fff', style }) => {
  const { colors, radius } = useTheme();
  return (
    <View style={[
      { backgroundColor: color || colors.primary, paddingHorizontal: 10, paddingVertical: 4, borderRadius: radius.full },
      style,
    ]}>
      <Text style={{ color: textColor, fontSize: 11, fontWeight: '700', letterSpacing: 0.5 }}>{label}</Text>
    </View>
  );
};

// ─── StarRating ──────────────────────────────────────────────────────────────
export const StarRating: React.FC<{ rating: number; size?: number; showCount?: number }> = ({
  rating, size = 14, showCount,
}) => {
  const { colors } = useTheme();
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 2 }}>
      <Ionicons name="star" size={size} color={colors.star} />
      <Text style={{ color: colors.text, fontSize: size, fontWeight: '700', marginLeft: 2 }}>
        {rating.toFixed(2)}
      </Text>
      {showCount !== undefined && (
        <Text style={{ color: colors.textMuted, fontSize: size - 1 }}>({showCount})</Text>
      )}
    </View>
  );
};

// ─── Divider ─────────────────────────────────────────────────────────────────
export const Divider: React.FC<{ style?: ViewStyle }> = ({ style }) => {
  const { colors } = useTheme();
  return <View style={[{ height: 1, backgroundColor: colors.border, marginVertical: 16 }, style]} />;
};
