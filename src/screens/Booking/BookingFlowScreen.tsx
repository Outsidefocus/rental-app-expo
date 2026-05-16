// src/screens/Booking/BookingFlowScreen.tsx
import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity, Platform,
} from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import { useTheme } from '../../hooks/useTheme';
import { useProperty } from '../../hooks/useTheme';
import { useAuthStore } from '../../store/useStore';
import { Button, Skeleton, Divider } from '../../components/common';
import Toast from 'react-native-toast-message';

const BookingFlowScreen = ({ route, navigation }: any) => {
  const { propertyId } = route.params;
  const { colors, radius, shadows } = useTheme();
  const user = useAuthStore(s => s.user);
  const { data: property, isLoading } = useProperty(propertyId);

  const [checkIn, setCheckIn] = useState<Date | null>(null);
  const [checkOut, setCheckOut] = useState<Date | null>(null);
  const [guests, setGuests] = useState(1);
  const [pickerMode, setPickerMode] = useState<'in' | 'out' | null>(null);

  const nights = checkIn && checkOut
    ? Math.max(1, Math.ceil((checkOut.getTime() - checkIn.getTime()) / (1000 * 60 * 60 * 24)))
    : 0;
  const subtotal = nights * (property?.price ?? 0);
  const cleaningFee = Math.round((property?.price ?? 0) * 0.12);
  const serviceFee = Math.round(subtotal * 0.08);
  const total = subtotal + cleaningFee + serviceFee;

  const formatDate = (d: Date) =>
    d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

  const handleConfirm = (date: Date) => {
    if (pickerMode === 'in') {
      setCheckIn(date);
      if (checkOut && date >= checkOut) setCheckOut(null);
    } else {
      if (checkIn && date <= checkIn) {
        Toast.show({ type: 'error', text1: 'Invalid date', text2: 'Check-out must be after check-in' });
      } else {
        setCheckOut(date);
      }
    }
    setPickerMode(null);
  };

  const handleBook = () => {
    if (!checkIn || !checkOut) {
      Toast.show({ type: 'error', text1: 'Select dates', text2: 'Please choose your check-in and check-out dates' });
      return;
    }
    navigation.navigate('BookingConfirm', {
      bookingData: {
        propertyId,
        property,
        userId: user?.id,
        checkIn: checkIn.toISOString(),
        checkOut: checkOut.toISOString(),
        guests,
        totalPrice: total,
      },
    });
  };

  if (isLoading || !property) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background, padding: 20, paddingTop: 60 }]}>
        <Skeleton height={200} style={{ marginBottom: 20 }} />
        <Skeleton height={24} width="60%" style={{ marginBottom: 12 }} />
        <Skeleton height={16} width="40%" />
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: colors.card, borderBottomColor: colors.border }]}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Book Your Stay</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: 20, paddingBottom: 120 }}>
        {/* Property summary */}
        <View style={[styles.propertyCard, { backgroundColor: colors.card, borderColor: colors.border, borderRadius: radius.lg }, shadows.sm]}>
          <Image source={{ uri: property.images[0] }} style={[styles.propertyImg, { borderRadius: radius.md }]} contentFit="cover" />
          <View style={{ flex: 1, marginLeft: 14 }}>
            <Text style={{ color: colors.text, fontWeight: '700', fontSize: 15, lineHeight: 20 }} numberOfLines={2}>{property.title}</Text>
            <Text style={{ color: colors.textMuted, fontSize: 13, marginTop: 4 }}>
              {property.location.city}, {property.location.country}
            </Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 6 }}>
              <Ionicons name="star" size={13} color={colors.star} />
              <Text style={{ color: colors.text, fontWeight: '700', fontSize: 13, marginLeft: 3 }}>{property.rating}</Text>
              <Text style={{ color: colors.textMuted, fontSize: 12, marginLeft: 3 }}>({property.reviewCount})</Text>
            </View>
          </View>
        </View>

        {/* Date pickers */}
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Select Dates</Text>
        <View style={[styles.dateRow, { borderColor: colors.border, borderRadius: radius.lg, backgroundColor: colors.surface }]}>
          <TouchableOpacity style={[styles.dateCell, { borderRightWidth: 1, borderRightColor: colors.border }]} onPress={() => setPickerMode('in')}>
            <Text style={{ color: colors.textMuted, fontSize: 11, fontWeight: '700', letterSpacing: 0.5 }}>CHECK-IN</Text>
            <Text style={{ color: checkIn ? colors.text : colors.textMuted, fontSize: 16, fontWeight: '700', marginTop: 4 }}>
              {checkIn ? formatDate(checkIn) : 'Add date'}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.dateCell} onPress={() => setPickerMode('out')}>
            <Text style={{ color: colors.textMuted, fontSize: 11, fontWeight: '700', letterSpacing: 0.5 }}>CHECK-OUT</Text>
            <Text style={{ color: checkOut ? colors.text : colors.textMuted, fontSize: 16, fontWeight: '700', marginTop: 4 }}>
              {checkOut ? formatDate(checkOut) : 'Add date'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Guest selector */}
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Guests</Text>
        <View style={[styles.guestRow, { backgroundColor: colors.surface, borderColor: colors.border, borderRadius: radius.lg }]}>
          <View>
            <Text style={{ color: colors.text, fontSize: 15, fontWeight: '600' }}>Number of guests</Text>
            <Text style={{ color: colors.textMuted, fontSize: 12, marginTop: 2 }}>Max {property.maxGuests} guests</Text>
          </View>
          <View style={styles.stepper}>
            <TouchableOpacity
              onPress={() => setGuests(Math.max(1, guests - 1))}
              style={[styles.stepBtn, { borderColor: colors.border, backgroundColor: guests <= 1 ? colors.surface : colors.card }]}
            >
              <Ionicons name="remove" size={18} color={guests <= 1 ? colors.textMuted : colors.text} />
            </TouchableOpacity>
            <Text style={{ color: colors.text, fontSize: 18, fontWeight: '800', width: 36, textAlign: 'center' }}>{guests}</Text>
            <TouchableOpacity
              onPress={() => setGuests(Math.min(property.maxGuests, guests + 1))}
              style={[styles.stepBtn, { borderColor: colors.border, backgroundColor: guests >= property.maxGuests ? colors.surface : colors.card }]}
            >
              <Ionicons name="add" size={18} color={guests >= property.maxGuests ? colors.textMuted : colors.text} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Price breakdown */}
        {nights > 0 && (
          <>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Price Summary</Text>
            <View style={[styles.priceCard, { backgroundColor: colors.surface, borderColor: colors.border, borderRadius: radius.lg }]}>
              <PriceRow label={`$${property.price} × ${nights} night${nights > 1 ? 's' : ''}`} value={`$${subtotal}`} colors={colors} />
              <PriceRow label="Cleaning fee" value={`$${cleaningFee}`} colors={colors} />
              <PriceRow label="Service fee" value={`$${serviceFee}`} colors={colors} />
              <Divider style={{ marginVertical: 12 }} />
              <PriceRow label="Total" value={`$${total}`} bold colors={colors} />
            </View>
          </>
        )}
      </ScrollView>

      {/* Bottom CTA */}
      <View style={[styles.bottomBar, { backgroundColor: colors.card, borderTopColor: colors.border }, shadows.lg]}>
        {nights > 0 && (
          <View style={{ marginBottom: 4 }}>
            <Text style={{ color: colors.textMuted, fontSize: 12 }}>Total · {nights} night{nights > 1 ? 's' : ''}</Text>
            <Text style={{ color: colors.primary, fontSize: 22, fontWeight: '900' }}>${total}</Text>
          </View>
        )}
        <Button title="Continue to Review" onPress={handleBook} style={{ flex: 1 }} icon="arrow-forward-outline" />
      </View>

      <DateTimePickerModal
        isVisible={pickerMode !== null}
        mode="date"
        onConfirm={handleConfirm}
        onCancel={() => setPickerMode(null)}
        minimumDate={pickerMode === 'out' && checkIn ? new Date(checkIn.getTime() + 86400000) : new Date()}
        date={pickerMode === 'out' && checkIn ? new Date(checkIn.getTime() + 86400000) : new Date()}
      />
    </View>
  );
};

const PriceRow = ({ label, value, bold, colors }: any) => (
  <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 }}>
    <Text style={{ color: bold ? colors.text : colors.textSecondary, fontSize: 15, fontWeight: bold ? '800' : '400' }}>{label}</Text>
    <Text style={{ color: bold ? colors.primary : colors.text, fontSize: 15, fontWeight: bold ? '900' : '600' }}>{value}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 52, paddingBottom: 14, paddingHorizontal: 20, borderBottomWidth: 1 },
  headerTitle: { fontSize: 17, fontWeight: '700' },
  propertyCard: { flexDirection: 'row', padding: 14, borderWidth: 1, marginBottom: 24 },
  propertyImg: { width: 88, height: 88 },
  sectionTitle: { fontSize: 17, fontWeight: '800', marginBottom: 12, marginTop: 8 },
  dateRow: { flexDirection: 'row', borderWidth: 1, marginBottom: 20, overflow: 'hidden' },
  dateCell: { flex: 1, padding: 16 },
  guestRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16, borderWidth: 1, marginBottom: 20 },
  stepper: { flexDirection: 'row', alignItems: 'center' },
  stepBtn: { width: 36, height: 36, borderRadius: 18, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  priceCard: { padding: 16, borderWidth: 1, marginBottom: 20 },
  bottomBar: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: 20, paddingBottom: 32, borderTopWidth: 1 },
});

export default BookingFlowScreen;
