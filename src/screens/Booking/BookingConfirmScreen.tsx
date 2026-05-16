// src/screens/Booking/BookingConfirmScreen.tsx
import React, { useState, useRef } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity, Animated,
} from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../../hooks/useTheme';
import { useAppStore } from '../../store/useStore';
import { Button, Divider } from '../../components/common';
import api from '../../services/api';
import Toast from 'react-native-toast-message';
import { Booking } from '../../types';

const PAYMENT_METHODS = [
  { id: 'card', label: 'Credit / Debit Card', icon: 'card-outline', last4: '4242' },
  { id: 'paypal', label: 'PayPal', icon: 'logo-paypal', last4: null },
  { id: 'apple', label: 'Apple Pay', icon: 'logo-apple', last4: null },
];

const BookingConfirmScreen = ({ route, navigation }: any) => {
  const { bookingData } = route.params;
  const { colors, radius, shadows } = useTheme();
  const addBooking = useAppStore(s => s.addBooking);
  const [selectedPayment, setSelectedPayment] = useState('card');
  const [loading, setLoading] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const scaleAnim = useRef(new Animated.Value(0)).current;

  const formatDate = (iso: string) =>
    new Date(iso).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });

  const nights = Math.ceil(
    (new Date(bookingData.checkOut).getTime() - new Date(bookingData.checkIn).getTime()) / (1000 * 60 * 60 * 24)
  );

  const handleConfirm = async () => {
    setLoading(true);
    try {
      const booking: Booking = await api.createBooking({
        propertyId: bookingData.propertyId,
        property: bookingData.property,
        userId: bookingData.userId,
        checkIn: bookingData.checkIn,
        checkOut: bookingData.checkOut,
        guests: bookingData.guests,
        totalPrice: bookingData.totalPrice,
      });
      addBooking(booking);
      setConfirmed(true);
      Animated.spring(scaleAnim, { toValue: 1, useNativeDriver: true, tension: 60, friction: 8 }).start();
    } catch {
      Toast.show({ type: 'error', text1: 'Booking failed', text2: 'Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  if (confirmed) {
    return (
      <LinearGradient colors={['#1A0E0A', '#2E1C15', '#1A0E0A']} style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: 32 }}>
        <Animated.View style={{ transform: [{ scale: scaleAnim }], alignItems: 'center' }}>
          <View style={[styles.successRing, { borderColor: colors.success }]}>
            <Ionicons name="checkmark" size={50} color={colors.success} />
          </View>
          <Text style={{ color: '#FFF8F2', fontSize: 28, fontWeight: '900', marginTop: 24, textAlign: 'center' }}>Booking Confirmed!</Text>
          <Text style={{ color: 'rgba(255,248,242,0.6)', fontSize: 15, marginTop: 10, textAlign: 'center', lineHeight: 22 }}>
            You're all set for {bookingData.property?.location?.city}. A confirmation has been sent to your email.
          </Text>

          <View style={[styles.confirmCard, { backgroundColor: 'rgba(255,248,242,0.06)', borderColor: 'rgba(255,248,242,0.12)', borderRadius: radius.lg }]}>
            <ConfirmRow icon="calendar-outline" label="Check-in" value={formatDate(bookingData.checkIn)} />
            <ConfirmRow icon="calendar" label="Check-out" value={formatDate(bookingData.checkOut)} />
            <ConfirmRow icon="people-outline" label="Guests" value={`${bookingData.guests} guest${bookingData.guests > 1 ? 's' : ''}`} />
            <ConfirmRow icon="cash-outline" label="Total Paid" value={`$${bookingData.totalPrice}`} highlight />
          </View>

          <Button
            title="View My Bookings"
            onPress={() => navigation.reset({ index: 0, routes: [{ name: 'Main' }] })}
            style={{ width: '100%', marginTop: 8 }}
          />
          <TouchableOpacity onPress={() => navigation.reset({ index: 0, routes: [{ name: 'Main' }] })} style={{ marginTop: 16 }}>
            <Text style={{ color: 'rgba(255,248,242,0.5)', fontSize: 14 }}>Back to Home</Text>
          </TouchableOpacity>
        </Animated.View>
      </LinearGradient>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: colors.card, borderBottomColor: colors.border }]}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Review & Pay</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: 20, paddingBottom: 120 }}>
        {/* Property summary */}
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Your Stay</Text>
        <View style={[styles.summaryCard, { backgroundColor: colors.card, borderColor: colors.border, borderRadius: radius.lg }, shadows.sm]}>
          <Image source={{ uri: bookingData.property?.images?.[0] }} style={[styles.summaryImg, { borderRadius: radius.md }]} contentFit="cover" />
          <View style={{ flex: 1, marginLeft: 14 }}>
            <Text style={{ color: colors.text, fontWeight: '700', fontSize: 15 }} numberOfLines={2}>{bookingData.property?.title}</Text>
            <Text style={{ color: colors.textMuted, fontSize: 13, marginTop: 4 }}>{bookingData.property?.location?.city}, {bookingData.property?.location?.country}</Text>
          </View>
        </View>

        {/* Booking details */}
        <View style={[styles.detailCard, { backgroundColor: colors.surface, borderColor: colors.border, borderRadius: radius.lg }]}>
          <DetailRow label="Check-in" value={formatDate(bookingData.checkIn)} colors={colors} />
          <DetailRow label="Check-out" value={formatDate(bookingData.checkOut)} colors={colors} />
          <DetailRow label="Guests" value={`${bookingData.guests} guest${bookingData.guests > 1 ? 's' : ''}`} colors={colors} />
          <DetailRow label="Duration" value={`${nights} night${nights > 1 ? 's' : ''}`} colors={colors} />
          <Divider style={{ marginVertical: 10 }} />
          <DetailRow label="Total Amount" value={`$${bookingData.totalPrice}`} bold colors={colors} />
        </View>

        {/* Payment method */}
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Payment Method</Text>
        {PAYMENT_METHODS.map(pm => (
          <TouchableOpacity
            key={pm.id}
            onPress={() => setSelectedPayment(pm.id)}
            style={[
              styles.paymentOption,
              {
                backgroundColor: selectedPayment === pm.id ? colors.primaryFaded : colors.surface,
                borderColor: selectedPayment === pm.id ? colors.primary : colors.border,
                borderRadius: radius.lg,
              },
            ]}
          >
            <View style={[styles.radioOuter, { borderColor: selectedPayment === pm.id ? colors.primary : colors.border }]}>
              {selectedPayment === pm.id && <View style={[styles.radioInner, { backgroundColor: colors.primary }]} />}
            </View>
            <Ionicons name={pm.icon as any} size={24} color={selectedPayment === pm.id ? colors.primary : colors.textSecondary} style={{ marginLeft: 12 }} />
            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text style={{ color: colors.text, fontWeight: '600', fontSize: 15 }}>{pm.label}</Text>
              {pm.last4 && <Text style={{ color: colors.textMuted, fontSize: 12, marginTop: 2 }}>Ending in {pm.last4}</Text>}
            </View>
            {selectedPayment === pm.id && <Ionicons name="checkmark-circle" size={22} color={colors.primary} />}
          </TouchableOpacity>
        ))}

        {/* Security note */}
        <View style={[styles.securityNote, { backgroundColor: colors.surface, borderColor: colors.border, borderRadius: radius.md }]}>
          <Ionicons name="shield-checkmark-outline" size={18} color={colors.success} />
          <Text style={{ color: colors.textMuted, fontSize: 13, marginLeft: 10, flex: 1, lineHeight: 18 }}>
            Your payment info is encrypted and securely processed. You won't be charged until confirmation.
          </Text>
        </View>
      </ScrollView>

      {/* Bottom confirm */}
      <View style={[styles.bottomBar, { backgroundColor: colors.card, borderTopColor: colors.border }, shadows.lg]}>
        <View style={{ marginBottom: 12 }}>
          <Text style={{ color: colors.textMuted, fontSize: 13 }}>Total due today</Text>
          <Text style={{ color: colors.primary, fontSize: 24, fontWeight: '900' }}>${bookingData.totalPrice}</Text>
        </View>
        <Button title="Confirm & Pay" onPress={handleConfirm} loading={loading} icon="lock-closed-outline" style={{ width: '100%' }} />
        <Text style={{ color: colors.textMuted, fontSize: 12, textAlign: 'center', marginTop: 10 }}>
          By confirming you agree to our cancellation policy
        </Text>
      </View>
    </View>
  );
};

const ConfirmRow = ({ icon, label, value, highlight }: any) => (
  <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
    <Ionicons name={icon} size={16} color="rgba(255,248,242,0.5)" />
    <Text style={{ color: 'rgba(255,248,242,0.5)', fontSize: 14, marginLeft: 10, flex: 1 }}>{label}</Text>
    <Text style={{ color: highlight ? '#C8783A' : '#FFF8F2', fontWeight: highlight ? '900' : '700', fontSize: 14 }}>{value}</Text>
  </View>
);

const DetailRow = ({ label, value, bold, colors }: any) => (
  <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 }}>
    <Text style={{ color: colors.textSecondary, fontSize: 14 }}>{label}</Text>
    <Text style={{ color: bold ? colors.primary : colors.text, fontWeight: bold ? '900' : '600', fontSize: 14 }}>{value}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 52, paddingBottom: 14, paddingHorizontal: 20, borderBottomWidth: 1 },
  headerTitle: { fontSize: 17, fontWeight: '700' },
  sectionTitle: { fontSize: 17, fontWeight: '800', marginBottom: 12, marginTop: 8 },
  summaryCard: { flexDirection: 'row', padding: 14, borderWidth: 1, marginBottom: 20 },
  summaryImg: { width: 88, height: 88 },
  detailCard: { padding: 16, borderWidth: 1, marginBottom: 20 },
  paymentOption: { flexDirection: 'row', alignItems: 'center', padding: 16, borderWidth: 1.5, marginBottom: 10 },
  radioOuter: { width: 22, height: 22, borderRadius: 11, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  radioInner: { width: 11, height: 11, borderRadius: 6 },
  securityNote: { flexDirection: 'row', alignItems: 'flex-start', padding: 14, borderWidth: 1, marginTop: 8 },
  bottomBar: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: 20, paddingBottom: 34, borderTopWidth: 1 },
  successRing: { width: 100, height: 100, borderRadius: 50, borderWidth: 3, alignItems: 'center', justifyContent: 'center' },
  confirmCard: { width: '100%', padding: 20, borderWidth: 1, marginTop: 28, marginBottom: 32 },
});

export default BookingConfirmScreen;
