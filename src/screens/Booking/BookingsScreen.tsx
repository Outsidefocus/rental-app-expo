// src/screens/Booking/BookingsScreen.tsx
import React, { useState } from 'react';
import {
  View, Text, StyleSheet, FlatList, TouchableOpacity,
} from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../../hooks/useTheme';
import { useAppStore } from '../../store/useStore';
import { Booking } from '../../types';

const STATUS_COLORS: Record<string, string> = {
  confirmed: '#4CAF84',
  pending: '#E8C547',
  cancelled: '#E05C5C',
  completed: '#5B8FD4',
};

const STATUS_ICONS: Record<string, string> = {
  confirmed: 'checkmark-circle',
  pending: 'time',
  cancelled: 'close-circle',
  completed: 'flag',
};

const TABS = ['All', 'Confirmed', 'Completed', 'Cancelled'];

const BookingsScreen = ({ navigation }: any) => {
  const { colors, radius, shadows } = useTheme();
  const bookings = useAppStore(s => s.bookings);
  const [activeTab, setActiveTab] = useState('All');

  const filtered = bookings.filter(b => {
    if (activeTab === 'All') return true;
    return b.status.toLowerCase() === activeTab.toLowerCase();
  });

  const formatDate = (iso: string) =>
    new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

  const nights = (b: Booking) =>
    Math.ceil((new Date(b.checkOut).getTime() - new Date(b.checkIn).getTime()) / (1000 * 60 * 60 * 24));

  const BookingCard = ({ item }: { item: Booking }) => {
    const statusColor = STATUS_COLORS[item.status] ?? colors.textMuted;
    const statusIcon = STATUS_ICONS[item.status] ?? 'ellipse';
    const n = nights(item);

    return (
      <TouchableOpacity
        style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border, borderRadius: radius.xl }, shadows.sm]}
        activeOpacity={0.85}
      >
        <View style={{ borderRadius: radius.lg, overflow: 'hidden' }}>
          <Image
            source={{ uri: item.property?.images?.[0] ?? 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400' }}
            style={styles.cardImage}
            contentFit="cover"
          />
          <LinearGradient colors={['transparent', 'rgba(26,14,10,0.5)']} style={StyleSheet.absoluteFillObject} />
          <View style={[styles.statusBadge, { backgroundColor: statusColor + '22', borderColor: statusColor }]}>
            <Ionicons name={statusIcon as any} size={13} color={statusColor} />
            <Text style={{ color: statusColor, fontSize: 11, fontWeight: '700', marginLeft: 4, textTransform: 'capitalize' }}>
              {item.status}
            </Text>
          </View>
        </View>

        <View style={{ padding: 14 }}>
          <Text style={[styles.cardTitle, { color: colors.text }]} numberOfLines={1}>
            {item.property?.title ?? 'Property'}
          </Text>
          <View style={styles.row}>
            <Ionicons name="location-outline" size={13} color={colors.textMuted} />
            <Text style={{ color: colors.textMuted, fontSize: 13, marginLeft: 4 }}>
              {item.property?.location?.city ?? ''}, {item.property?.location?.country ?? ''}
            </Text>
          </View>

          <View style={[styles.datesRow, { backgroundColor: colors.surface, borderRadius: radius.md, borderColor: colors.border }]}>
            <View style={styles.dateBlock}>
              <Text style={{ color: colors.textMuted, fontSize: 10, fontWeight: '700', letterSpacing: 0.5 }}>CHECK-IN</Text>
              <Text style={{ color: colors.text, fontSize: 13, fontWeight: '700', marginTop: 2 }}>{formatDate(item.checkIn)}</Text>
            </View>
            <View style={[styles.dateDivider, { backgroundColor: colors.border }]} />
            <View style={styles.dateBlock}>
              <Text style={{ color: colors.textMuted, fontSize: 10, fontWeight: '700', letterSpacing: 0.5 }}>CHECK-OUT</Text>
              <Text style={{ color: colors.text, fontSize: 13, fontWeight: '700', marginTop: 2 }}>{formatDate(item.checkOut)}</Text>
            </View>
          </View>

          <View style={[styles.row, { justifyContent: 'space-between', marginTop: 12 }]}>
            <View style={styles.row}>
              <Ionicons name="moon-outline" size={14} color={colors.textMuted} />
              <Text style={{ color: colors.textMuted, fontSize: 13, marginLeft: 4 }}>{n} night{n > 1 ? 's' : ''}</Text>
              <Text style={{ color: colors.border, marginHorizontal: 8 }}>·</Text>
              <Ionicons name="people-outline" size={14} color={colors.textMuted} />
              <Text style={{ color: colors.textMuted, fontSize: 13, marginLeft: 4 }}>{item.guests} guest{item.guests > 1 ? 's' : ''}</Text>
            </View>
            <Text style={{ color: colors.primary, fontWeight: '900', fontSize: 16 }}>${item.totalPrice}</Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: colors.background }]}>
        <Text style={[styles.title, { color: colors.text }]}>My Trips</Text>
        <Text style={{ color: colors.textMuted, fontSize: 14, marginTop: 4 }}>
          {bookings.length} total booking{bookings.length !== 1 ? 's' : ''}
        </Text>
      </View>

      {/* Tabs */}
      <View style={{ paddingHorizontal: 20, marginBottom: 16 }}>
        <View style={[styles.tabRow, { backgroundColor: colors.surface, borderRadius: radius.full }]}>
          {TABS.map(tab => (
            <TouchableOpacity
              key={tab}
              onPress={() => setActiveTab(tab)}
              style={[
                styles.tab,
                { borderRadius: radius.full },
                activeTab === tab && { backgroundColor: colors.primary },
              ]}
            >
              <Text style={{
                color: activeTab === tab ? '#FFF8F2' : colors.textMuted,
                fontSize: 13,
                fontWeight: activeTab === tab ? '700' : '500',
              }}>
                {tab}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {filtered.length === 0 ? (
        <View style={styles.empty}>
          <Ionicons name="calendar-outline" size={56} color={colors.textMuted} />
          <Text style={{ color: colors.text, fontSize: 20, fontWeight: '800', marginTop: 16 }}>No trips yet</Text>
          <Text style={{ color: colors.textMuted, fontSize: 14, marginTop: 8, textAlign: 'center', lineHeight: 22 }}>
            Time to plan your next adventure. Find a stay and book it here.
          </Text>
          <TouchableOpacity
            onPress={() => navigation.navigate('HomeTab')}
            style={[styles.exploreBtn, { backgroundColor: colors.primary, borderRadius: 30 }]}
          >
            <Text style={{ color: '#FFF8F2', fontWeight: '700', fontSize: 15 }}>Explore Stays</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (
            <View style={{ paddingHorizontal: 20 }}>
              <BookingCard item={item} />
            </View>
          )}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 100, paddingTop: 4 }}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { paddingTop: 60, paddingHorizontal: 20, paddingBottom: 16 },
  title: { fontSize: 28, fontWeight: '900' },
  tabRow: { flexDirection: 'row', padding: 4 },
  tab: { flex: 1, paddingVertical: 8, alignItems: 'center' },
  card: { marginBottom: 18, borderWidth: 1, overflow: 'hidden' },
  cardImage: { width: '100%', height: 160 },
  cardTitle: { fontSize: 16, fontWeight: '700', marginBottom: 4 },
  statusBadge: {
    position: 'absolute', top: 12, right: 12,
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: 10, paddingVertical: 5,
    borderRadius: 20, borderWidth: 1,
  },
  datesRow: {
    flexDirection: 'row', marginTop: 12,
    borderWidth: 1, overflow: 'hidden',
  },
  dateBlock: { flex: 1, padding: 12 },
  dateDivider: { width: 1, marginVertical: 10 },
  row: { flexDirection: 'row', alignItems: 'center' },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 40 },
  exploreBtn: { marginTop: 24, paddingHorizontal: 28, paddingVertical: 14 },
});

export default BookingsScreen;
