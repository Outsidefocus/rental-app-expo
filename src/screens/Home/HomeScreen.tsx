// src/screens/Home/HomeScreen.tsx
import React, { useState, useCallback } from 'react';
import {
  View, Text, StyleSheet, FlatList, ScrollView,
  TouchableOpacity, RefreshControl, StatusBar, Dimensions,
} from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../hooks/useTheme';
import { useAuthStore, useAppStore } from '../../store/useStore';
import { useProperties, useFeaturedProperties } from '../../hooks/useTheme';
import { SearchFilters } from '../../types';
import PropertyCard from '../../components/home/PropertyCard';
import { SearchBar } from '../../components/home/SearchBar';
import { PropertyCardSkeleton, Skeleton } from '../../components/common';
import { POPULAR_LOCATIONS } from '../../constants/mockData';

const { width } = Dimensions.get('window');

const HomeScreen = ({ navigation }: any) => {
  const { colors, radius, shadows } = useTheme();
  const user = useAuthStore(s => s.user);
  const isDark = useAppStore(s => s.isDarkMode);
  const [filters, setFilters] = useState<SearchFilters>({});
  const [refreshing, setRefreshing] = useState(false);

  const { data: properties, isLoading, refetch } = useProperties(filters);
  const { data: featured, isLoading: featuredLoading } = useFeaturedProperties();

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await refetch();
    setRefreshing(false);
  }, [refetch]);

  const greeting = () => {
    const h = new Date().getHours();
    if (h < 12) return 'Good morning';
    if (h < 17) return 'Good afternoon';
    return 'Good evening';
  };

  const Header = () => (
    <View>
      {/* Top bar */}
      <LinearGradient colors={[colors.background, colors.background]} style={styles.topBar}>
        <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />
        <View>
          <Text style={{ color: colors.textMuted, fontSize: 13 }}>{greeting()},</Text>
          <Text style={[styles.userName, { color: colors.text }]}>{user?.name?.split(' ')[0] ?? 'Traveler'} 👋</Text>
        </View>
        <TouchableOpacity
          onPress={() => navigation.navigate('ProfileTab')}
          style={[styles.avatar, { borderColor: colors.primary }]}
        >
          <Image source={{ uri: user?.avatar }} style={styles.avatarImg} contentFit="cover" />
        </TouchableOpacity>
      </LinearGradient>

      {/* Search */}
      <View style={{ paddingHorizontal: 20, paddingBottom: 20 }}>
        <SearchBar onSearch={setFilters} />
      </View>

      {/* Featured carousel */}
      <View style={{ marginBottom: 28 }}>
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Featured Stays</Text>
          <TouchableOpacity>
            <Text style={{ color: colors.primary, fontWeight: '600', fontSize: 13 }}>See all</Text>
          </TouchableOpacity>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingLeft: 20, paddingRight: 4 }}>
          {featuredLoading
            ? [1, 2].map(i => <PropertyCardSkeleton key={i} />)
            : featured?.map(p => (
                <PropertyCard
                  key={p.id}
                  property={p}
                  variant="featured"
                  onPress={() => navigation.navigate('PropertyDetail', { propertyId: p.id })}
                />
              ))
          }
        </ScrollView>
      </View>

      {/* Popular Locations */}
      <View style={{ marginBottom: 28 }}>
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Popular Destinations</Text>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingLeft: 20, paddingRight: 4 }}>
          {POPULAR_LOCATIONS.map(loc => (
            <TouchableOpacity
              key={loc.id}
              onPress={() => setFilters({ location: loc.name })}
              style={[styles.locationChip, { borderRadius: radius.xl, overflow: 'hidden' }, shadows.sm]}
            >
              <Image source={{ uri: loc.image }} style={styles.locationImg} contentFit="cover" />
              <LinearGradient colors={['transparent', 'rgba(26,14,10,0.75)']} style={StyleSheet.absoluteFillObject} />
              <View style={styles.locationText}>
                <Text style={{ color: '#FFF8F2', fontWeight: '800', fontSize: 14 }}>{loc.name}</Text>
                <Text style={{ color: 'rgba(255,248,242,0.7)', fontSize: 11 }}>{loc.count} stays</Text>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* All properties header */}
      <View style={[styles.sectionHeader, { paddingBottom: 4 }]}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          {Object.keys(filters).length > 0 ? 'Search Results' : 'All Stays'}
        </Text>
        {Object.keys(filters).length > 0 && (
          <TouchableOpacity onPress={() => setFilters({})}>
            <Text style={{ color: colors.error, fontWeight: '600', fontSize: 13 }}>Clear</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <FlatList
        data={isLoading ? [] : (properties ?? [])}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={{ paddingHorizontal: 20 }}>
            <PropertyCard
              property={item}
              onPress={() => navigation.navigate('PropertyDetail', { propertyId: item.id })}
            />
          </View>
        )}
        ListHeaderComponent={Header}
        ListEmptyComponent={
          isLoading ? (
            <View style={{ paddingHorizontal: 20 }}>
              {[1, 2, 3].map(i => <PropertyCardSkeleton key={i} />)}
            </View>
          ) : (
            <View style={styles.emptyState}>
              <Ionicons name="search-outline" size={48} color={colors.textMuted} />
              <Text style={{ color: colors.textMuted, marginTop: 12, fontSize: 15 }}>No properties found</Text>
              <TouchableOpacity onPress={() => setFilters({})} style={{ marginTop: 12 }}>
                <Text style={{ color: colors.primary, fontWeight: '600' }}>Clear filters</Text>
              </TouchableOpacity>
            </View>
          )
        }
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.primary} />}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  topBar: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 20, paddingTop: 56, paddingBottom: 20,
  },
  userName: { fontSize: 22, fontWeight: '800', marginTop: 2 },
  avatar: { width: 44, height: 44, borderRadius: 22, borderWidth: 2.5, overflow: 'hidden' },
  avatarImg: { width: '100%', height: '100%' },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, marginBottom: 14 },
  sectionTitle: { fontSize: 19, fontWeight: '800', letterSpacing: 0.2 },
  locationChip: { width: 130, height: 90, marginRight: 12, overflow: 'hidden' },
  locationImg: { width: '100%', height: '100%' },
  locationText: { position: 'absolute', bottom: 10, left: 12 },
  emptyState: { alignItems: 'center', paddingVertical: 60 },
});

export default HomeScreen;
