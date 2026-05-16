// src/screens/Host/HostDashboardScreen.tsx
import React from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
} from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../../hooks/useTheme';
import { MOCK_PROPERTIES } from '../../constants/mockData';
import Toast from 'react-native-toast-message';
import { Input, Button } from '../../components/common';

const HostDashboardScreen = ({ navigation }: any) => {
  const { colors, radius, shadows } = useTheme();
  const hostProperties = MOCK_PROPERTIES.slice(0, 2);

  const StatBox = ({ icon, value, label, color }: { icon: string; value: string; label: string; color: string }) => (
    <View style={[styles.statBox, { backgroundColor: colors.surface, borderColor: colors.border, borderRadius: radius.lg }]}>
      <View style={[styles.statIcon, { backgroundColor: color + '20' }]}>
        <Ionicons name={icon as any} size={20} color={color} />
      </View>
      <Text style={{ color: colors.text, fontSize: 22, fontWeight: '900', marginTop: 10 }}>{value}</Text>
      <Text style={{ color: colors.textMuted, fontSize: 12, marginTop: 2 }}>{label}</Text>
    </View>
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        {/* Header */}
        <LinearGradient colors={['#2E1C15', '#1A0E0A']} style={styles.headerGrad}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginBottom: 16 }}>
            <Ionicons name="arrow-back" size={24} color="#FFF8F2" />
          </TouchableOpacity>
          <Text style={{ color: '#FFF8F2', fontSize: 28, fontWeight: '900' }}>Host Dashboard</Text>
          <Text style={{ color: 'rgba(255,248,242,0.6)', fontSize: 14, marginTop: 6 }}>
            Manage your listings and track performance
          </Text>
        </LinearGradient>

        <View style={{ padding: 20 }}>
          {/* Stats grid */}
          <Text style={[styles.sectionTitle, { color: colors.text }]}>This Month</Text>
          <View style={styles.statsGrid}>
            <StatBox icon="cash-outline" value="$3,240" label="Earnings" color={colors.primary} />
            <StatBox icon="calendar-outline" value="14" label="Bookings" color="#4CAF84" />
            <StatBox icon="eye-outline" value="482" label="Views" color="#5B8FD4" />
            <StatBox icon="star-outline" value="4.94" label="Avg Rating" color="#E8C547" />
          </View>

          {/* My Listings */}
          <View style={[styles.row, { justifyContent: 'space-between', marginTop: 24, marginBottom: 14 }]}>
            <Text style={[styles.sectionTitle, { color: colors.text, marginBottom: 0 }]}>My Listings</Text>
            <TouchableOpacity
              onPress={() => navigation.navigate('AddProperty')}
              style={[styles.addBtn, { backgroundColor: colors.primary, borderRadius: radius.full }]}
            >
              <Ionicons name="add" size={16} color="#FFF8F2" />
              <Text style={{ color: '#FFF8F2', fontSize: 13, fontWeight: '700', marginLeft: 4 }}>Add New</Text>
            </TouchableOpacity>
          </View>

          {hostProperties.map(p => (
            <View key={p.id} style={[styles.listingCard, { backgroundColor: colors.card, borderColor: colors.border, borderRadius: radius.lg }, shadows.sm]}>
              <Image source={{ uri: p.images[0] }} style={[styles.listingImg, { borderRadius: radius.md }]} contentFit="cover" />
              <View style={{ flex: 1, marginLeft: 14 }}>
                <Text style={{ color: colors.text, fontWeight: '700', fontSize: 14 }} numberOfLines={2}>{p.title}</Text>
                <Text style={{ color: colors.textMuted, fontSize: 12, marginTop: 4 }}>
                  {p.location.city}, {p.location.country}
                </Text>
                <View style={[styles.row, { marginTop: 8, gap: 12 }]}>
                  <View style={styles.row}>
                    <Ionicons name="star" size={12} color="#E8C547" />
                    <Text style={{ color: colors.text, fontSize: 12, fontWeight: '700', marginLeft: 3 }}>{p.rating}</Text>
                  </View>
                  <Text style={{ color: colors.primary, fontWeight: '800', fontSize: 13 }}>${p.price}/night</Text>
                </View>
              </View>
              <View style={{ justifyContent: 'space-between', alignItems: 'flex-end' }}>
                <View style={[styles.activeBadge, { backgroundColor: '#4CAF8420', borderColor: '#4CAF84' }]}>
                  <Text style={{ color: '#4CAF84', fontSize: 10, fontWeight: '700' }}>ACTIVE</Text>
                </View>
                <TouchableOpacity style={{ padding: 4 }}>
                  <Ionicons name="ellipsis-vertical" size={18} color={colors.textMuted} />
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

// ─── AddPropertyScreen ────────────────────────────────────────────────────────
export const AddPropertyScreen = ({ navigation }: any) => {
  const { colors, radius } = useTheme();
  const [step, setStep] = React.useState(1);
  const [title, setTitle] = React.useState('');
  const [description, setDescription] = React.useState('');
  const [price, setPrice] = React.useState('');
  const [city, setCity] = React.useState('');
  const [type, setType] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const TYPES = ['apartment', 'house', 'villa', 'cabin', 'studio'];

  const handleSubmit = async () => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    setLoading(false);
    Toast.show({ type: 'success', text1: 'Property listed!', text2: 'Your property is now live.' });
    navigation.goBack();
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.addHeader, { backgroundColor: colors.card, borderBottomColor: colors.border }]}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="close" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.addHeaderTitle, { color: colors.text }]}>List Your Property</Text>
        <Text style={{ color: colors.textMuted, fontSize: 13 }}>Step {step}/3</Text>
      </View>

      {/* Progress bar */}
      <View style={[styles.progressTrack, { backgroundColor: colors.surface }]}>
        <View style={[styles.progressFill, { backgroundColor: colors.primary, width: `${(step / 3) * 100}%` }]} />
      </View>

      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 120 }}>
        {step === 1 && (
          <>
            <Text style={[styles.stepTitle, { color: colors.text }]}>Basic Information</Text>
            <Input label="Property Title" value={title} onChangeText={setTitle} placeholder="A beautiful villa in..." icon="home-outline" />
            <Input label="Description" value={description} onChangeText={setDescription} placeholder="Describe your property..." icon="document-text-outline" />
            <Text style={{ color: colors.textMuted, fontSize: 11, fontWeight: '700', letterSpacing: 0.5, marginBottom: 10 }}>PROPERTY TYPE</Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 20 }}>
              {TYPES.map(t => (
                <TouchableOpacity
                  key={t}
                  onPress={() => setType(t)}
                  style={[
                    styles.typeChip,
                    {
                      borderColor: type === t ? colors.primary : colors.border,
                      backgroundColor: type === t ? colors.primaryFaded : colors.surface,
                      borderRadius: radius.full,
                    },
                  ]}
                >
                  <Text style={{ color: type === t ? colors.primary : colors.textSecondary, fontWeight: '600', textTransform: 'capitalize' }}>{t}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </>
        )}

        {step === 2 && (
          <>
            <Text style={[styles.stepTitle, { color: colors.text }]}>Location & Pricing</Text>
            <Input label="City" value={city} onChangeText={setCity} placeholder="City name" icon="location-outline" />
            <Input label="Price per Night (USD)" value={price} onChangeText={setPrice} keyboardType="numeric" placeholder="e.g. 150" icon="cash-outline" />
          </>
        )}

        {step === 3 && (
          <>
            <Text style={[styles.stepTitle, { color: colors.text }]}>Photos</Text>
            <TouchableOpacity style={[styles.uploadBox, { backgroundColor: colors.surface, borderColor: colors.border, borderRadius: radius.lg }]}>
              <Ionicons name="cloud-upload-outline" size={40} color={colors.textMuted} />
              <Text style={{ color: colors.textMuted, fontSize: 15, marginTop: 12, fontWeight: '600' }}>Tap to upload photos</Text>
              <Text style={{ color: colors.textMuted, fontSize: 13, marginTop: 4 }}>JPG, PNG up to 10MB each</Text>
            </TouchableOpacity>
          </>
        )}
      </ScrollView>

      <View style={[styles.addBottomBar, { backgroundColor: colors.card, borderTopColor: colors.border }]}>
        {step > 1 && (
          <TouchableOpacity
            onPress={() => setStep(s => s - 1)}
            style={[styles.backStepBtn, { borderColor: colors.border, borderRadius: radius.lg }]}
          >
            <Ionicons name="arrow-back" size={20} color={colors.text} />
          </TouchableOpacity>
        )}
        <Button
          title={step < 3 ? 'Next Step' : 'Publish Property'}
          onPress={step < 3 ? () => setStep(s => s + 1) : handleSubmit}
          loading={loading}
          icon={step < 3 ? 'arrow-forward-outline' : 'checkmark-outline'}
          style={{ flex: 1, marginLeft: step > 1 ? 12 : 0 }}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  headerGrad: { paddingTop: 60, paddingHorizontal: 20, paddingBottom: 28 },
  sectionTitle: { fontSize: 18, fontWeight: '800', marginBottom: 14 },
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  statBox: { width: '47%', padding: 16, borderWidth: 1 },
  statIcon: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  row: { flexDirection: 'row', alignItems: 'center' },
  addBtn: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14, paddingVertical: 8 },
  listingCard: { flexDirection: 'row', padding: 14, borderWidth: 1, marginBottom: 12 },
  listingImg: { width: 80, height: 80 },
  activeBadge: { borderWidth: 1, paddingHorizontal: 8, paddingVertical: 3, borderRadius: 20 },
  addHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 52, paddingBottom: 14, paddingHorizontal: 20, borderBottomWidth: 1 },
  addHeaderTitle: { fontSize: 17, fontWeight: '700' },
  progressTrack: { height: 3 },
  progressFill: { height: '100%' },
  stepTitle: { fontSize: 22, fontWeight: '900', marginBottom: 24 },
  typeChip: { paddingHorizontal: 18, paddingVertical: 10, borderWidth: 1.5 },
  uploadBox: { height: 200, borderWidth: 2, borderStyle: 'dashed', alignItems: 'center', justifyContent: 'center' },
  addBottomBar: { position: 'absolute', bottom: 0, left: 0, right: 0, flexDirection: 'row', alignItems: 'center', padding: 20, paddingBottom: 34, borderTopWidth: 1 },
  backStepBtn: { width: 50, height: 52, alignItems: 'center', justifyContent: 'center', borderWidth: 1 },
});

export default HostDashboardScreen;
