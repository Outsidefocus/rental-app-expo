// src/screens/Property/PropertyDetailScreen.tsx
import React, { useState, useRef } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  Dimensions, StatusBar, FlatList, Animated,
} from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../hooks/useTheme';
import { useAppStore } from '../../store/useStore';
import { useProperty, usePropertyReviews } from '../../hooks/useTheme';
import { Button, StarRating, Skeleton, Divider, Badge } from '../../components/common';
import { MOCK_REVIEWS } from '../../constants/mockData';

const { width, height } = Dimensions.get('window');
const IMAGE_HEIGHT = height * 0.45;

const PropertyDetailScreen = ({ route, navigation }: any) => {
  const { propertyId } = route.params;
  const { colors, radius, shadows } = useTheme();
  const toggleFavorite = useAppStore(s => s.toggleFavorite);
  const isFav = useAppStore(s => s.isFavorite(propertyId));
  const { data: property, isLoading } = useProperty(propertyId);
  const scrollY = useRef(new Animated.Value(0)).current;
  const [imgIndex, setImgIndex] = useState(0);
  const heartScale = useRef(new Animated.Value(1)).current;

  const headerOpacity = scrollY.interpolate({ inputRange: [IMAGE_HEIGHT - 100, IMAGE_HEIGHT], outputRange: [0, 1], extrapolate: 'clamp' });

  const handleFav = () => {
    Animated.sequence([
      Animated.spring(heartScale, { toValue: 1.4, useNativeDriver: true, speed: 80 }),
      Animated.spring(heartScale, { toValue: 1, useNativeDriver: true, speed: 80 }),
    ]).start();
    toggleFavorite(propertyId);
  };

  if (isLoading || !property) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <Skeleton height={IMAGE_HEIGHT} borderRadius={0} />
        <View style={{ padding: 20 }}>
          <Skeleton height={24} width="70%" style={{ marginBottom: 12 }} />
          <Skeleton height={16} width="50%" style={{ marginBottom: 24 }} />
          <Skeleton height={80} style={{ marginBottom: 16 }} />
          <Skeleton height={16} width="60%" />
        </View>
      </View>
    );
  }

  const reviews = MOCK_REVIEWS.filter(r => r.propertyId === propertyId);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar barStyle="light-content" />

      {/* Sticky header (appears on scroll) */}
      <Animated.View style={[styles.stickyHeader, { backgroundColor: colors.card, borderBottomColor: colors.border, opacity: headerOpacity }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.headerBtn}>
          <Ionicons name="arrow-back" size={22} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.stickyTitle, { color: colors.text }]} numberOfLines={1}>{property.title}</Text>
        <Animated.View style={{ transform: [{ scale: heartScale }] }}>
          <TouchableOpacity onPress={handleFav} style={styles.headerBtn}>
            <Ionicons name={isFav ? 'heart' : 'heart-outline'} size={22} color={isFav ? colors.favorite : colors.text} />
          </TouchableOpacity>
        </Animated.View>
      </Animated.View>

      <Animated.ScrollView
        showsVerticalScrollIndicator={false}
        onScroll={Animated.event([{ nativeEvent: { contentOffset: { y: scrollY } } }], { useNativeDriver: true })}
        scrollEventThrottle={16}
        contentContainerStyle={{ paddingBottom: 120 }}
      >
        {/* Image Gallery */}
        <View style={{ height: IMAGE_HEIGHT }}>
          <FlatList
            data={property.images}
            horizontal pagingEnabled
            showsHorizontalScrollIndicator={false}
            onMomentumScrollEnd={e => setImgIndex(Math.round(e.nativeEvent.contentOffset.x / width))}
            keyExtractor={(_, i) => String(i)}
            renderItem={({ item }) => (
              <Image source={{ uri: item }} style={{ width, height: IMAGE_HEIGHT }} contentFit="cover" />
            )}
          />
          <LinearGradient colors={['rgba(26,14,10,0.45)', 'transparent']} style={styles.imgTopGrad} />
          <LinearGradient colors={['transparent', 'rgba(26,14,10,0.3)']} style={styles.imgBottomGrad} />

          {/* Back + Fav overlay buttons */}
          <View style={styles.overlayButtons}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.overlayBtn}>
              <Ionicons name="arrow-back" size={22} color="#FFF8F2" />
            </TouchableOpacity>
            <Animated.View style={{ transform: [{ scale: heartScale }] }}>
              <TouchableOpacity onPress={handleFav} style={styles.overlayBtn}>
                <Ionicons name={isFav ? 'heart' : 'heart-outline'} size={22} color={isFav ? colors.favorite : '#FFF8F2'} />
              </TouchableOpacity>
            </Animated.View>
          </View>

          {/* Dot indicators */}
          <View style={styles.dots}>
            {property.images.map((_, i) => (
              <View key={i} style={[styles.dot, { backgroundColor: i === imgIndex ? '#FFF8F2' : 'rgba(255,248,242,0.4)', width: i === imgIndex ? 18 : 7 }]} />
            ))}
          </View>

          {/* Image count badge */}
          <View style={[styles.imgCount, { backgroundColor: 'rgba(26,14,10,0.6)' }]}>
            <Ionicons name="images-outline" size={13} color="#FFF8F2" />
            <Text style={{ color: '#FFF8F2', fontSize: 12, marginLeft: 4 }}>{imgIndex + 1}/{property.images.length}</Text>
          </View>
        </View>

        {/* Content */}
        <View style={{ padding: 20 }}>
          {/* Title block */}
          <View style={[styles.row, { justifyContent: 'space-between', marginBottom: 6 }]}>
            <Badge label={property.type.toUpperCase()} />
            <StarRating rating={property.rating} showCount={property.reviewCount} size={14} />
          </View>
          <Text style={[styles.title, { color: colors.text }]}>{property.title}</Text>
          <View style={[styles.row, { marginTop: 8 }]}>
            <Ionicons name="location" size={15} color={colors.primary} />
            <Text style={{ color: colors.textSecondary, fontSize: 14, marginLeft: 5 }}>
              {property.location.address}, {property.location.city}, {property.location.country}
            </Text>
          </View>

          {/* Quick stats */}
          <View style={[styles.statsRow, { backgroundColor: colors.surface, borderRadius: radius.lg, borderColor: colors.border }]}>
            {[
              { icon: 'people-outline', value: `${property.maxGuests}`, label: 'Guests' },
              { icon: 'bed-outline', value: `${property.bedrooms}`, label: 'Bedrooms' },
              { icon: 'water-outline', value: `${property.bathrooms}`, label: 'Baths' },
              { icon: 'star', value: property.rating.toFixed(1), label: 'Rating' },
            ].map((s, i) => (
              <View key={i} style={[styles.statItem, i < 3 && { borderRightWidth: 1, borderRightColor: colors.border }]}>
                <Ionicons name={s.icon as any} size={18} color={colors.primary} />
                <Text style={{ color: colors.text, fontWeight: '800', fontSize: 16, marginTop: 4 }}>{s.value}</Text>
                <Text style={{ color: colors.textMuted, fontSize: 11 }}>{s.label}</Text>
              </View>
            ))}
          </View>

          <Divider />

          {/* Host */}
          <View style={[styles.row, { justifyContent: 'space-between' }]}>
            <View style={styles.row}>
              <Image source={{ uri: property.host.avatar }} style={styles.hostAvatar} contentFit="cover" />
              <View style={{ marginLeft: 12 }}>
                <Text style={{ color: colors.textMuted, fontSize: 12 }}>Hosted by</Text>
                <Text style={{ color: colors.text, fontWeight: '700', fontSize: 16 }}>{property.host.name}</Text>
                <Text style={{ color: colors.textMuted, fontSize: 12, marginTop: 2 }}>
                  Member since {property.host.joinedYear} · {property.host.responseRate}% response rate
                </Text>
              </View>
            </View>
            <TouchableOpacity style={[styles.contactBtn, { borderColor: colors.primary, borderRadius: radius.full }]}>
              <Ionicons name="chatbubble-outline" size={18} color={colors.primary} />
            </TouchableOpacity>
          </View>

          <Divider />

          {/* Description */}
          <Text style={[styles.sectionTitle, { color: colors.text }]}>About this place</Text>
          <Text style={{ color: colors.textSecondary, fontSize: 15, lineHeight: 24, marginTop: 10 }}>
            {property.description}
          </Text>

          <Divider />

          {/* Amenities */}
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Amenities</Text>
          <View style={styles.amenitiesGrid}>
            {property.amenities.map(a => (
              <View key={a.id} style={[styles.amenityItem, { backgroundColor: colors.surface, borderColor: colors.border, borderRadius: radius.md }]}>
                <Ionicons name={a.icon as any} size={20} color={colors.primary} />
                <Text style={{ color: colors.textSecondary, fontSize: 13, marginTop: 6, textAlign: 'center' }}>{a.name}</Text>
              </View>
            ))}
          </View>

          <Divider />

          {/* Map placeholder */}
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Location</Text>
          <View style={[styles.mapPlaceholder, { backgroundColor: colors.surface, borderColor: colors.border, borderRadius: radius.lg }]}>
            <Ionicons name="map-outline" size={36} color={colors.textMuted} />
            <Text style={{ color: colors.textMuted, marginTop: 8, fontSize: 14 }}>
              {property.location.city}, {property.location.country}
            </Text>
            <Text style={{ color: colors.textMuted, fontSize: 12, marginTop: 4 }}>
              {property.location.lat.toFixed(4)}, {property.location.lng.toFixed(4)}
            </Text>
          </View>

          <Divider />

          {/* Reviews */}
          <View style={[styles.row, { justifyContent: 'space-between', marginBottom: 16 }]}>
            <Text style={[styles.sectionTitle, { color: colors.text, marginBottom: 0 }]}>Reviews</Text>
            <StarRating rating={property.rating} showCount={property.reviewCount} size={14} />
          </View>

          {reviews.length === 0 ? (
            <Text style={{ color: colors.textMuted, fontSize: 14 }}>No reviews yet.</Text>
          ) : (
            reviews.map(r => (
              <View key={r.id} style={[styles.reviewCard, { backgroundColor: colors.surface, borderColor: colors.border, borderRadius: radius.lg }]}>
                <View style={[styles.row, { justifyContent: 'space-between', marginBottom: 10 }]}>
                  <View style={styles.row}>
                    <Image source={{ uri: r.userAvatar }} style={styles.reviewAvatar} contentFit="cover" />
                    <View style={{ marginLeft: 10 }}>
                      <Text style={{ color: colors.text, fontWeight: '700', fontSize: 14 }}>{r.userName}</Text>
                      <Text style={{ color: colors.textMuted, fontSize: 12 }}>{new Date(r.createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</Text>
                    </View>
                  </View>
                  <StarRating rating={r.rating} size={13} />
                </View>
                <Text style={{ color: colors.textSecondary, fontSize: 14, lineHeight: 22 }}>{r.comment}</Text>
              </View>
            ))
          )}
        </View>
      </Animated.ScrollView>

      {/* Bottom booking bar */}
      <View style={[styles.bottomBar, { backgroundColor: colors.card, borderTopColor: colors.border }, shadows.lg]}>
        <View>
          <Text style={{ color: colors.textMuted, fontSize: 12 }}>Per night</Text>
          <View style={styles.row}>
            <Text style={{ color: colors.primary, fontSize: 26, fontWeight: '900' }}>${property.price}</Text>
            <Text style={{ color: colors.textMuted, fontSize: 14, marginLeft: 4, marginTop: 6 }}>/night</Text>
          </View>
        </View>
        <Button
          title="Book Now"
          onPress={() => navigation.navigate('BookingFlow', { propertyId: property.id })}
          style={{ flex: 1, marginLeft: 20 }}
          icon="calendar-outline"
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  stickyHeader: {
    position: 'absolute', top: 0, left: 0, right: 0, zIndex: 100,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingTop: 50, paddingBottom: 12, paddingHorizontal: 16,
    borderBottomWidth: 1,
  },
  stickyTitle: { flex: 1, fontWeight: '700', fontSize: 16, marginHorizontal: 12 },
  headerBtn: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
  imgTopGrad: { position: 'absolute', top: 0, left: 0, right: 0, height: 100 },
  imgBottomGrad: { position: 'absolute', bottom: 0, left: 0, right: 0, height: 80 },
  overlayButtons: { position: 'absolute', top: 52, left: 0, right: 0, flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 16 },
  overlayBtn: { backgroundColor: 'rgba(26,14,10,0.45)', borderRadius: 22, width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  dots: { position: 'absolute', bottom: 16, left: 0, right: 0, flexDirection: 'row', justifyContent: 'center', gap: 5 },
  dot: { height: 7, borderRadius: 4, backgroundColor: '#FFF8F2' },
  imgCount: { position: 'absolute', bottom: 14, right: 16, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 20 },
  title: { fontSize: 22, fontWeight: '900', marginTop: 10, lineHeight: 29 },
  statsRow: { flexDirection: 'row', marginTop: 18, borderWidth: 1 },
  statItem: { flex: 1, alignItems: 'center', paddingVertical: 14 },
  hostAvatar: { width: 52, height: 52, borderRadius: 26 },
  contactBtn: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center', borderWidth: 1.5 },
  sectionTitle: { fontSize: 18, fontWeight: '800', marginBottom: 4 },
  amenitiesGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 12 },
  amenityItem: { width: '30%', paddingVertical: 14, alignItems: 'center', borderWidth: 1 },
  mapPlaceholder: { height: 130, alignItems: 'center', justifyContent: 'center', borderWidth: 1, marginTop: 12 },
  reviewCard: { padding: 16, marginBottom: 12, borderWidth: 1 },
  reviewAvatar: { width: 40, height: 40, borderRadius: 20 },
  bottomBar: { position: 'absolute', bottom: 0, left: 0, right: 0, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 14, paddingBottom: 30, borderTopWidth: 1 },
  row: { flexDirection: 'row', alignItems: 'center' },
});

export default PropertyDetailScreen;
