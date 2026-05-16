// src/hooks/useTheme.ts
import { useAppStore } from '../store/useStore';
import { DarkColors, LightColors, Colors, Spacing, BorderRadius, Shadows, Fonts } from '../constants/theme';

export const useTheme = () => {
  const isDarkMode = useAppStore(s => s.isDarkMode);
  const palette = isDarkMode ? DarkColors : LightColors;

  return {
    isDark: isDarkMode,
    colors: {
      ...palette,
      primary: Colors.primary,
      primaryDark: Colors.primaryDark,
      primaryLight: Colors.primaryLight,
      primaryFaded: Colors.primaryFaded,
      accent: Colors.accent,
      success: Colors.success,
      error: Colors.error,
      warning: Colors.warning,
      favorite: Colors.favorite,
      star: Colors.star,
      overlay: Colors.overlay,
      overlayLight: Colors.overlayLight,
      shadow: Colors.shadow,
    },
    spacing: Spacing,
    radius: BorderRadius,
    shadows: Shadows,
    fonts: Fonts,
  };
};

// src/hooks/useProperties.ts
import { useQuery } from '@tanstack/react-query';
import { SearchFilters } from '../types';
import api from '../services/api';

export const useProperties = (filters?: SearchFilters) => {
  return useQuery({
    queryKey: ['properties', filters],
    queryFn: () => api.getProperties(filters),
    staleTime: 5 * 60 * 1000,
  });
};

export const useProperty = (id: string) => {
  return useQuery({
    queryKey: ['property', id],
    queryFn: () => api.getProperty(id),
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
  });
};

export const useFeaturedProperties = () => {
  return useQuery({
    queryKey: ['featured-properties'],
    queryFn: () => api.getFeaturedProperties(),
    staleTime: 10 * 60 * 1000,
  });
};

export const usePropertyReviews = (propertyId: string) => {
  return useQuery({
    queryKey: ['reviews', propertyId],
    queryFn: () => api.getPropertyReviews(propertyId),
    enabled: !!propertyId,
  });
};
