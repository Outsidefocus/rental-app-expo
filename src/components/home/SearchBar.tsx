// src/components/home/SearchBar.tsx
import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, Modal, ScrollView, Pressable,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../../hooks/useTheme';
import { useAppStore } from '../../store/useStore';
import { SearchFilters } from '../../types';
import { Button } from '../common';

interface SearchBarProps {
  onSearch: (filters: SearchFilters) => void;
  onFocus?: () => void;
}

const PROPERTY_TYPES = ['apartment', 'house', 'villa', 'cabin', 'studio'] as const;
const PRICE_RANGES = [
  { label: 'Any', min: 0, max: 9999 },
  { label: '< $150', min: 0, max: 150 },
  { label: '$150–$300', min: 150, max: 300 },
  { label: '$300–$500', min: 300, max: 500 },
  { label: '$500+', min: 500, max: 9999 },
];

export const SearchBar: React.FC<SearchBarProps> = ({ onSearch, onFocus }) => {
  const { colors, radius, shadows } = useTheme();
  const [query, setQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [selectedPriceRange, setSelectedPriceRange] = useState(0);
  const [minRating, setMinRating] = useState(0);

  const handleSearch = () => {
    const filters: SearchFilters = { location: query };
    if (selectedType) filters.propertyType = selectedType as any;
    if (selectedPriceRange > 0) {
      filters.minPrice = PRICE_RANGES[selectedPriceRange].min;
      filters.maxPrice = PRICE_RANGES[selectedPriceRange].max;
    }
    if (minRating > 0) filters.minRating = minRating;
    onSearch(filters);
  };

  const activeFilterCount = [selectedType, selectedPriceRange > 0, minRating > 0].filter(Boolean).length;

  return (
    <View>
      <View style={[styles.container, { backgroundColor: colors.surface, borderColor: colors.border, borderRadius: radius.full }, shadows.sm]}>
        <Ionicons name="search-outline" size={19} color={colors.textMuted} style={{ marginLeft: 14 }} />
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Where are you going?"
          placeholderTextColor={colors.textMuted}
          onFocus={onFocus}
          onSubmitEditing={handleSearch}
          returnKeyType="search"
          style={[styles.input, { color: colors.text }]}
        />
        {query.length > 0 && (
          <TouchableOpacity onPress={() => setQuery('')} style={{ marginRight: 8 }}>
            <Ionicons name="close-circle" size={18} color={colors.textMuted} />
          </TouchableOpacity>
        )}
        <TouchableOpacity
          onPress={() => setShowFilters(true)}
          style={[styles.filterBtn, { backgroundColor: activeFilterCount > 0 ? colors.primary : colors.inputBg, borderRadius: radius.full }]}
        >
          <Ionicons name="options-outline" size={18} color={activeFilterCount > 0 ? '#FFF8F2' : colors.textSecondary} />
          {activeFilterCount > 0 && (
            <View style={[styles.filterBadge, { backgroundColor: colors.accent }]}>
              <Text style={{ color: '#1A0E0A', fontSize: 10, fontWeight: '800' }}>{activeFilterCount}</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>

      {/* Filter Modal */}
      <Modal visible={showFilters} animationType="slide" presentationStyle="pageSheet">
        <View style={[styles.modalContainer, { backgroundColor: colors.background }]}>
          <View style={[styles.modalHeader, { borderBottomColor: colors.border }]}>
            <TouchableOpacity onPress={() => setShowFilters(false)}>
              <Ionicons name="close" size={24} color={colors.text} />
            </TouchableOpacity>
            <Text style={[styles.modalTitle, { color: colors.text }]}>Filters</Text>
            <TouchableOpacity onPress={() => { setSelectedType(null); setSelectedPriceRange(0); setMinRating(0); }}>
              <Text style={{ color: colors.primary, fontWeight: '600' }}>Clear all</Text>
            </TouchableOpacity>
          </View>

          <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 20 }}>
            {/* Property Type */}
            <Text style={[styles.sectionLabel, { color: colors.text }]}>Property Type</Text>
            <View style={styles.chipRow}>
              {PROPERTY_TYPES.map(type => (
                <TouchableOpacity
                  key={type}
                  onPress={() => setSelectedType(selectedType === type ? null : type)}
                  style={[
                    styles.chip,
                    { borderColor: selectedType === type ? colors.primary : colors.border,
                      backgroundColor: selectedType === type ? colors.primaryFaded : colors.surface },
                  ]}
                >
                  <Text style={{ color: selectedType === type ? colors.primary : colors.textSecondary, fontWeight: '600', textTransform: 'capitalize' }}>
                    {type}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Price Range */}
            <Text style={[styles.sectionLabel, { color: colors.text }]}>Price Range</Text>
            <View style={styles.chipRow}>
              {PRICE_RANGES.map((range, i) => (
                <TouchableOpacity
                  key={range.label}
                  onPress={() => setSelectedPriceRange(i)}
                  style={[
                    styles.chip,
                    { borderColor: selectedPriceRange === i ? colors.primary : colors.border,
                      backgroundColor: selectedPriceRange === i ? colors.primaryFaded : colors.surface },
                  ]}
                >
                  <Text style={{ color: selectedPriceRange === i ? colors.primary : colors.textSecondary, fontWeight: '600' }}>
                    {range.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Min Rating */}
            <Text style={[styles.sectionLabel, { color: colors.text }]}>Minimum Rating</Text>
            <View style={styles.chipRow}>
              {[0, 4, 4.5, 4.8].map(r => (
                <TouchableOpacity
                  key={r}
                  onPress={() => setMinRating(r)}
                  style={[
                    styles.chip,
                    { borderColor: minRating === r ? colors.primary : colors.border,
                      backgroundColor: minRating === r ? colors.primaryFaded : colors.surface },
                  ]}
                >
                  <Text style={{ color: minRating === r ? colors.primary : colors.textSecondary, fontWeight: '600' }}>
                    {r === 0 ? 'Any' : `${r}+ ⭐`}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>

          <View style={{ padding: 20, paddingBottom: 36 }}>
            <Button
              title="Apply Filters"
              onPress={() => { handleSearch(); setShowFilters(false); }}
              style={{ width: '100%' }}
            />
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flexDirection: 'row', alignItems: 'center', height: 52, borderWidth: 1 },
  input: { flex: 1, fontSize: 15, marginLeft: 10 },
  filterBtn: { marginRight: 6, padding: 9, position: 'relative' },
  filterBadge: {
    position: 'absolute', top: 3, right: 3,
    width: 16, height: 16, borderRadius: 8,
    alignItems: 'center', justifyContent: 'center',
  },
  modalContainer: { flex: 1 },
  modalHeader: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    padding: 20, borderBottomWidth: 1,
  },
  modalTitle: { fontSize: 17, fontWeight: '700' },
  sectionLabel: { fontSize: 15, fontWeight: '700', marginBottom: 12, marginTop: 24 },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  chip: { paddingHorizontal: 16, paddingVertical: 9, borderRadius: 30, borderWidth: 1.5 },
});

export default SearchBar;
