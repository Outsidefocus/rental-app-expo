// src/components/home/PropertyCard.tsx
import React, { useRef } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet,
  Animated, Pressable, Dimensions,
} from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../../hooks/useTheme';
import { useAppStore } from '../../store/useStore';
import { Property } from '../../types';
import { StarRating, Badge } from '../common';

const { width } = Dimensions.get('window');

interface PropertyCardProps {
  property: Property;
  onPress: () => void;
  variant?: 'default' | 'featured' | 'compact';
}

const PropertyCard: React.FC<PropertyCardProps> = ({ property, onPress, variant = 'default' }) => {
  const { colors, radius, shadows } = useTheme();
  const toggleFavorite = useAppStore(s => s.toggleFavorite);
  const isFavorite = useAppStore(s => s.isFavorite(property.id));
  const heartScale = useRef(new Animated.Value(1)).current;

  const handleFavorite = () => {
    Animated.sequence([
      Animated.spring(heartScale, { toValue: 1.35, useNativeDriver: true, speed: 80 }),
      Animated.spring(heartScale, { toValue: 1, useNativeDriver: true, speed: 80 }),
    ]).start();
    toggleFavorite(property.id);
  };

  if (variant === 'featured') {
    return (
      <Pressable onPress={onPress} style={[styles.featuredCard, { borderRadius: radius.xl }, shadows.lg]}>
        <Image
          source={{ uri: property.images[0] }}
          style={styles.featuredImage}
          contentFit="cover"
          transition={300}
        />
        <LinearGradient
          colors={['transparent', 'rgba(26,14,10,0.85)']}
          style={styles.featuredGradient}
        />
        <View style={styles.featuredContent}>
          <Badge label={property.type.toUpperCase()} color={colors.primary} style={{ alignSelf: 'flex-start', marginBottom: 8 }} />
          <Text style={[styles.featuredTitle, { color: '#FFF8F2' }]} numberOfLines={2}>
            {property.title}
          </Text>
          <View style={styles.row}>
            <Ionicons name="location-outline" size={13} color="rgba(255,248,242,0.75)" />
            <Text style={{ color: 'rgba(255,248,242,0.75)', fontSize: 13, marginLeft: 3 }}>
              {property.location.city}, {property.location.country}
            </Text>
          </View>
          <View style={[styles.row, { justifyContent: 'space-between', marginTop: 12 }]}>
            <StarRating rating={property.rating} showCount={property.reviewCount} size={13} />
            <Text style={{ color: '#FFF8F2', fontWeight: '800', fontSize: 17 }}>
              ${property.price}<Text style={{ fontWeight: '400', fontSize: 13 }}>/night</Text>
            </Text>
          </View>
        </View>
        <TouchableOpacity style={styles.favoriteBtn} onPress={handleFavorite}>
          <Animated.View style={{ transform: [{ scale: heartScale }] }}>
            <Ionicons name={isFavorite ? 'heart' : 'heart-outline'} size={22} color={isFavorite ? colors.favorite : '#FFF8F2'} />
          </Animated.View>
        </TouchableOpacity>
      </Pressable>
    );
  }

  if (variant === 'compact') {
    return (
      <Pressable onPress={onPress} style={[styles.compactCard, { backgroundColor: colors.card, borderRadius: radius.lg, borderColor: colors.border }, shadows.sm]}>
        <Image source={{ uri: property.images[0] }} style={styles.compactImage} contentFit="cover" transition={300} />
        <View style={styles.compactContent}>
          <Text style={[styles.compactTitle, { color: colors.text }]} numberOfLines={1}>{property.title}</Text>
          <View style={styles.row}>
            <Ionicons name="location-outline" size={12} color={colors.textMuted} />
            <Text style={{ color: colors.textMuted, fontSize: 12, marginLeft: 2 }}>{property.location.city}</Text>
          </View>
          <View style={[styles.row, { justifyContent: 'space-between', marginTop: 8 }]}>
            <StarRating rating={property.rating} size={12} />
            <Text style={{ color: colors.primary, fontWeight: '800', fontSize: 15 }}>${property.price}<Text style={{ color: colors.textMuted, fontWeight: '400', fontSize: 12 }}>/n</Text></Text>
          </View>
        </View>
      </Pressable>
    );
  }

  // Default card
  return (
    <Pressable onPress={onPress} style={[styles.card, { backgroundColor: colors.card, borderRadius: radius.xl, borderColor: colors.border }, shadows.md]}>
      <View style={{ borderRadius: radius.xl, overflow: 'hidden' }}>
        <Image source={{ uri: property.images[0] }} style={styles.cardImage} contentFit="cover" transition={300} />
        <TouchableOpacity style={styles.favoriteBtn} onPress={handleFavorite}>
          <Animated.View style={{ transform: [{ scale: heartScale }] }}>
            <View style={styles.favoriteBg}>
              <Ionicons name={isFavorite ? 'heart' : 'heart-outline'} size={20} color={isFavorite ? colors.favorite : '#FFF8F2'} />
            </View>
          </Animated.View>
        </TouchableOpacity>
        <View style={[styles.typeBadgeContainer]}>
          <Badge label={property.type.toUpperCase()} color="rgba(26,14,10,0.7)" />
        </View>
      </View>
      <View style={styles.cardContent}>
        <Text style={[styles.cardTitle, { color: colors.text }]} numberOfLines={1}>{property.title}</Text>
        <View style={[styles.row, { marginTop: 4 }]}>
          <Ionicons name="location-outline" size={13} color={colors.textMuted} />
          <Text style={{ color: colors.textMuted, fontSize: 13, marginLeft: 3 }}>
            {property.location.city}, {property.location.country}
          </Text>
        </View>
        <View style={[styles.row, { justifyContent: 'space-between', marginTop: 10 }]}>
          <StarRating rating={property.rating} showCount={property.reviewCount} size={13} />
          <View style={styles.row}>
            <Ionicons name="people-outline" size={13} color={colors.textMuted} />
            <Text style={{ color: colors.textMuted, fontSize: 12, marginLeft: 3 }}>{property.maxGuests} guests</Text>
          </View>
        </View>
        <View style={[styles.row, { justifyContent: 'space-between', marginTop: 10, paddingTop: 10, borderTopWidth: 1, borderTopColor: colors.border }]}>
          <View style={styles.row}>
            <Ionicons name="bed-outline" size={14} color={colors.textSecondary} />
            <Text style={{ color: colors.textSecondary, fontSize: 13, marginLeft: 4 }}>{property.bedrooms} bed</Text>
            <Text style={{ color: colors.border, marginHorizontal: 8 }}>·</Text>
            <Ionicons name="water-outline" size={14} color={colors.textSecondary} />
            <Text style={{ color: colors.textSecondary, fontSize: 13, marginLeft: 4 }}>{property.bathrooms} bath</Text>
          </View>
          <Text style={{ color: colors.primary, fontWeight: '800', fontSize: 17 }}>
            ${property.price}<Text style={{ color: colors.textMuted, fontWeight: '400', fontSize: 13 }}>/night</Text>
          </Text>
        </View>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: { marginBottom: 20, borderWidth: 1, overflow: 'hidden' },
  cardImage: { width: '100%', height: 210 },
  cardContent: { padding: 14 },
  cardTitle: { fontSize: 16, fontWeight: '700', letterSpacing: 0.2 },
  featuredCard: { width: width * 0.78, marginRight: 16, overflow: 'hidden' },
  featuredImage: { width: '100%', height: 260 },
  featuredGradient: { ...StyleSheet.absoluteFillObject },
  featuredContent: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: 18 },
  featuredTitle: { fontSize: 17, fontWeight: '800', marginBottom: 5, lineHeight: 23 },
  compactCard: { width: 180, marginRight: 14, borderWidth: 1, overflow: 'hidden' },
  compactImage: { width: '100%', height: 120 },
  compactContent: { padding: 10 },
  compactTitle: { fontSize: 13, fontWeight: '700', marginBottom: 3 },
  favoriteBtn: { position: 'absolute', top: 12, right: 12 },
  favoriteBg: { backgroundColor: 'rgba(26,14,10,0.45)', borderRadius: 20, padding: 7 },
  typeBadgeContainer: { position: 'absolute', top: 12, left: 12 },
  row: { flexDirection: 'row', alignItems: 'center' },
});

export default PropertyCard;
