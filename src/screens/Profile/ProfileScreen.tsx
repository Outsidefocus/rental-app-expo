// src/screens/Profile/ProfileScreen.tsx
import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  Switch, Alert, Modal, KeyboardAvoidingView, Platform,
} from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../../hooks/useTheme';
import { useAuthStore, useAppStore } from '../../store/useStore';
import { Button, Input, Divider } from '../../components/common';
import Toast from 'react-native-toast-message';

const ProfileScreen = ({ navigation }: any) => {
  const { colors, radius, shadows } = useTheme();
  const { user, logout, updateProfile } = useAuthStore();
  const { isDarkMode, toggleDarkMode, bookings, favorites } = useAppStore();
  const [editModal, setEditModal] = useState(false);
  const [editName, setEditName] = useState(user?.name ?? '');
  const [editPhone, setEditPhone] = useState(user?.phone ?? '');
  const [saving, setSaving] = useState(false);

  const handleLogout = () => {
    Alert.alert('Sign Out', 'Are you sure you want to sign out?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Sign Out', style: 'destructive', onPress: logout },
    ]);
  };

  const handleSave = async () => {
    setSaving(true);
    await new Promise(r => setTimeout(r, 800));
    updateProfile({ name: editName, phone: editPhone });
    setSaving(false);
    setEditModal(false);
    Toast.show({ type: 'success', text1: 'Profile updated!' });
  };

  const StatCard = ({ value, label }: { value: string | number; label: string }) => (
    <View style={[styles.statCard, { backgroundColor: colors.surface, borderColor: colors.border, borderRadius: radius.lg }]}>
      <Text style={{ color: colors.primary, fontSize: 22, fontWeight: '900' }}>{value}</Text>
      <Text style={{ color: colors.textMuted, fontSize: 12, marginTop: 2 }}>{label}</Text>
    </View>
  );

  const MenuItem = ({
    icon, label, value, onPress, danger, toggle, toggleValue, onToggle,
  }: {
    icon: string; label: string; value?: string; onPress?: () => void;
    danger?: boolean; toggle?: boolean; toggleValue?: boolean; onToggle?: (v: boolean) => void;
  }) => (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={toggle ? 1 : 0.7}
      style={[styles.menuItem, { borderBottomColor: colors.border }]}
    >
      <View style={[styles.menuIcon, { backgroundColor: danger ? 'rgba(224,92,92,0.12)' : colors.primaryFaded }]}>
        <Ionicons name={icon as any} size={18} color={danger ? colors.error : colors.primary} />
      </View>
      <Text style={[styles.menuLabel, { color: danger ? colors.error : colors.text }]}>{label}</Text>
      <View style={{ flex: 1 }} />
      {value ? <Text style={{ color: colors.textMuted, fontSize: 13, marginRight: 8 }}>{value}</Text> : null}
      {toggle ? (
        <Switch
          value={toggleValue}
          onValueChange={onToggle}
          trackColor={{ false: colors.border, true: colors.primary }}
          thumbColor="#FFF8F2"
        />
      ) : (
        <Ionicons name="chevron-forward" size={16} color={colors.textMuted} />
      )}
    </TouchableOpacity>
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        {/* Header gradient */}
        <LinearGradient colors={['#2E1C15', '#1A0E0A']} style={styles.headerGradient}>
          <Text style={[styles.screenTitle, { color: '#FFF8F2' }]}>Profile</Text>

          {/* Avatar + name */}
          <View style={styles.avatarSection}>
            <View style={[styles.avatarRing, { borderColor: colors.primary }]}>
              <Image
                source={{ uri: user?.avatar ?? 'https://i.pravatar.cc/150?img=32' }}
                style={styles.avatar}
                contentFit="cover"
              />
            </View>
            <TouchableOpacity style={[styles.editAvatarBtn, { backgroundColor: colors.primary }]}>
              <Ionicons name="camera" size={14} color="#FFF8F2" />
            </TouchableOpacity>
          </View>
          <Text style={{ color: '#FFF8F2', fontSize: 22, fontWeight: '900', marginTop: 12 }}>{user?.name}</Text>
          <Text style={{ color: 'rgba(255,248,242,0.6)', fontSize: 14, marginTop: 4 }}>{user?.email}</Text>
          {user?.isHost && (
            <View style={[styles.hostBadge, { borderColor: colors.accent }]}>
              <Ionicons name="home" size={12} color={colors.accent} />
              <Text style={{ color: colors.accent, fontSize: 11, fontWeight: '700', marginLeft: 5 }}>VERIFIED HOST</Text>
            </View>
          )}

          <TouchableOpacity
            onPress={() => { setEditName(user?.name ?? ''); setEditPhone(user?.phone ?? ''); setEditModal(true); }}
            style={[styles.editBtn, { borderColor: 'rgba(255,248,242,0.3)', borderRadius: radius.full }]}
          >
            <Ionicons name="pencil" size={14} color="#FFF8F2" />
            <Text style={{ color: '#FFF8F2', fontSize: 13, fontWeight: '600', marginLeft: 6 }}>Edit Profile</Text>
          </TouchableOpacity>
        </LinearGradient>

        {/* Stats */}
        <View style={[styles.statsRow, { paddingHorizontal: 20 }]}>
          <StatCard value={bookings.length} label="Bookings" />
          <StatCard value={favorites.length} label="Saved" />
          <StatCard value={user?.isHost ? '3' : '0'} label="Listings" />
        </View>

        <View style={{ padding: 20 }}>
          {/* Account section */}
          <Text style={[styles.sectionLabel, { color: colors.textMuted }]}>ACCOUNT</Text>
          <View style={[styles.menuCard, { backgroundColor: colors.card, borderColor: colors.border, borderRadius: radius.lg }]}>
            <MenuItem icon="person-outline" label="Personal Info" onPress={() => setEditModal(true)} />
            <MenuItem icon="notifications-outline" label="Notifications" value="On" onPress={() => {}} />
            <MenuItem icon="lock-closed-outline" label="Privacy & Security" onPress={() => {}} />
            <MenuItem icon="card-outline" label="Payment Methods" onPress={() => {}} />
          </View>

          {/* Preferences */}
          <Text style={[styles.sectionLabel, { color: colors.textMuted }]}>PREFERENCES</Text>
          <View style={[styles.menuCard, { backgroundColor: colors.card, borderColor: colors.border, borderRadius: radius.lg }]}>
            <MenuItem
              icon="moon-outline"
              label="Dark Mode"
              toggle
              toggleValue={isDarkMode}
              onToggle={toggleDarkMode}
            />
            <MenuItem icon="globe-outline" label="Language" value="English" onPress={() => {}} />
            <MenuItem icon="cash-outline" label="Currency" value="USD" onPress={() => {}} />
          </View>

          {/* Host section */}
          {user?.isHost && (
            <>
              <Text style={[styles.sectionLabel, { color: colors.textMuted }]}>HOST</Text>
              <View style={[styles.menuCard, { backgroundColor: colors.card, borderColor: colors.border, borderRadius: radius.lg }]}>
                <MenuItem icon="home-outline" label="My Listings" onPress={() => navigation.navigate('HostDashboard')} />
                <MenuItem icon="add-circle-outline" label="Add New Property" onPress={() => navigation.navigate('AddProperty')} />
                <MenuItem icon="stats-chart-outline" label="Earnings & Stats" onPress={() => {}} />
              </View>
            </>
          )}

          {/* Support */}
          <Text style={[styles.sectionLabel, { color: colors.textMuted }]}>SUPPORT</Text>
          <View style={[styles.menuCard, { backgroundColor: colors.card, borderColor: colors.border, borderRadius: radius.lg }]}>
            <MenuItem icon="help-circle-outline" label="Help Center" onPress={() => {}} />
            <MenuItem icon="chatbubble-outline" label="Contact Us" onPress={() => {}} />
            <MenuItem icon="star-outline" label="Rate the App" onPress={() => {}} />
          </View>

          {/* Logout */}
          <View style={[styles.menuCard, { backgroundColor: colors.card, borderColor: colors.border, borderRadius: radius.lg }]}>
            <MenuItem icon="log-out-outline" label="Sign Out" onPress={handleLogout} danger />
          </View>

          <Text style={{ color: colors.textMuted, fontSize: 12, textAlign: 'center', marginTop: 16 }}>
            StayLux v1.0.0 · Made with ❤️
          </Text>
        </View>
      </ScrollView>

      {/* Edit Profile Modal */}
      <Modal visible={editModal} animationType="slide" presentationStyle="pageSheet">
        <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
          <View style={[styles.modalContainer, { backgroundColor: colors.background }]}>
            <View style={[styles.modalHeader, { borderBottomColor: colors.border }]}>
              <TouchableOpacity onPress={() => setEditModal(false)}>
                <Ionicons name="close" size={24} color={colors.text} />
              </TouchableOpacity>
              <Text style={[styles.modalTitle, { color: colors.text }]}>Edit Profile</Text>
              <View style={{ width: 24 }} />
            </View>
            <ScrollView contentContainerStyle={{ padding: 24 }}>
              <View style={styles.modalAvatar}>
                <Image
                  source={{ uri: user?.avatar ?? 'https://i.pravatar.cc/150?img=32' }}
                  style={styles.modalAvatarImg}
                  contentFit="cover"
                />
                <TouchableOpacity style={[styles.modalCameraBtn, { backgroundColor: colors.primary }]}>
                  <Ionicons name="camera" size={16} color="#FFF8F2" />
                </TouchableOpacity>
              </View>
              <Input
                label="Full Name"
                value={editName}
                onChangeText={setEditName}
                icon="person-outline"
                placeholder="Your full name"
              />
              <Input
                label="Email"
                value={user?.email ?? ''}
                onChangeText={() => {}}
                icon="mail-outline"
                keyboardType="email-address"
                autoCapitalize="none"
              />
              <Input
                label="Phone"
                value={editPhone}
                onChangeText={setEditPhone}
                icon="call-outline"
                keyboardType="phone-pad"
                placeholder="+1 (555) 000-0000"
              />
              <Button title="Save Changes" onPress={handleSave} loading={saving} style={{ marginTop: 8 }} />
            </ScrollView>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  headerGradient: { paddingTop: 60, paddingBottom: 28, paddingHorizontal: 20, alignItems: 'center' },
  screenTitle: { alignSelf: 'flex-start', fontSize: 28, fontWeight: '900', marginBottom: 20 },
  avatarSection: { position: 'relative' },
  avatarRing: { width: 94, height: 94, borderRadius: 47, borderWidth: 3, overflow: 'hidden' },
  avatar: { width: '100%', height: '100%' },
  editAvatarBtn: { position: 'absolute', bottom: 0, right: 0, width: 28, height: 28, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  hostBadge: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, paddingHorizontal: 12, paddingVertical: 5, borderRadius: 20, marginTop: 10 },
  editBtn: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, paddingHorizontal: 18, paddingVertical: 9, marginTop: 16 },
  statsRow: { flexDirection: 'row', gap: 12, marginTop: -16, marginBottom: 8 },
  statCard: { flex: 1, alignItems: 'center', paddingVertical: 16, borderWidth: 1 },
  sectionLabel: { fontSize: 11, fontWeight: '700', letterSpacing: 1, marginTop: 20, marginBottom: 8 },
  menuCard: { borderWidth: 1, overflow: 'hidden' },
  menuItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 14, paddingHorizontal: 16, borderBottomWidth: 1 },
  menuIcon: { width: 36, height: 36, borderRadius: 10, alignItems: 'center', justifyContent: 'center', marginRight: 14 },
  menuLabel: { fontSize: 15, fontWeight: '500' },
  modalContainer: { flex: 1 },
  modalHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 20, borderBottomWidth: 1 },
  modalTitle: { fontSize: 17, fontWeight: '700' },
  modalAvatar: { alignItems: 'center', marginBottom: 28, position: 'relative' },
  modalAvatarImg: { width: 90, height: 90, borderRadius: 45 },
  modalCameraBtn: { position: 'absolute', bottom: 0, right: '35%', width: 30, height: 30, borderRadius: 15, alignItems: 'center', justifyContent: 'center' },
});

export default ProfileScreen;
