// src/screens/Home/FavoritesScreen.tsx
import React from 'react';
import {
  View, Text, StyleSheet, FlatList, TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../hooks/useTheme';
import { useAppStore } from '../../store/useStore';
import { MOCK_PROPERTIES } from '../../constants/mockData';
import PropertyCard from '../../components/home/PropertyCard';

const FavoritesScreen = ({ navigation }: any) => {
  const { colors } = useTheme();
  const favorites = useAppStore(s => s.favorites);
  const favoriteProperties = MOCK_PROPERTIES.filter(p => favorites.includes(p.id));

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { backgroundColor: colors.background }]}>
        <Text style={[styles.title, { color: colors.text }]}>Saved Stays</Text>
        <Text style={{ color: colors.textMuted, fontSize: 14, marginTop: 4 }}>
          {favoriteProperties.length} {favoriteProperties.length === 1 ? 'property' : 'properties'} saved
        </Text>
      </View>

      {favoriteProperties.length === 0 ? (
        <View style={styles.empty}>
          <Ionicons name="heart-outline" size={60} color={colors.textMuted} />
          <Text style={{ color: colors.text, fontSize: 20, fontWeight: '800', marginTop: 16 }}>No saved stays yet</Text>
          <Text style={{ color: colors.textMuted, fontSize: 14, marginTop: 8, textAlign: 'center', lineHeight: 22 }}>
            Tap the heart on any property to save it here for later.
          </Text>
          <TouchableOpacity
            onPress={() => navigation.navigate('HomeTab')}
            style={[styles.exploreBtn, { backgroundColor: colors.primary, borderRadius: 30 }]}
          >
            <Text style={{ color: '#FFF8F2', fontWeight: '700', fontSize: 15 }}>Explore Properties</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={favoriteProperties}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (
            <View style={{ paddingHorizontal: 20 }}>
              <PropertyCard
                property={item}
                onPress={() => navigation.navigate('HomeTab', {
                  screen: 'PropertyDetail',
                  params: { propertyId: item.id },
                })}
              />
            </View>
          )}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 100, paddingTop: 8 }}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { paddingTop: 60, paddingHorizontal: 20, paddingBottom: 16 },
  title: { fontSize: 28, fontWeight: '900' },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 40 },
  exploreBtn: { marginTop: 24, paddingHorizontal: 28, paddingVertical: 14 },
});

export default FavoritesScreen;
