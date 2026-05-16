// src/screens/Auth/LoginScreen.tsx
import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, KeyboardAvoidingView, Platform, Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../hooks/useTheme';
import { useAuthStore } from '../../store/useStore';
import { Button, Input } from '../../components/common';
import Toast from 'react-native-toast-message';

const { height } = Dimensions.get('window');

const LoginScreen = ({ navigation }: any) => {
  const { colors, radius } = useTheme();
  const { login, isLoading } = useAuthStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!email.includes('@')) e.email = 'Enter a valid email';
    if (password.length < 6) e.password = 'Password must be at least 6 characters';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleLogin = async () => {
    if (!validate()) return;
    const success = await login(email, password);
    if (!success) {
      Toast.show({ type: 'error', text1: 'Login failed', text2: 'Invalid credentials. Try again.' });
    }
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <LinearGradient colors={['#1A0E0A', '#2E1C15', '#1A0E0A']} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
          {/* Logo / Hero */}
          <View style={styles.hero}>
            <View style={[styles.logoRing, { borderColor: colors.primary }]}>
              <Ionicons name="home" size={34} color={colors.primary} />
            </View>
            <Text style={[styles.brand, { color: '#FFF8F2' }]}>StayLux</Text>
            <Text style={{ color: 'rgba(255,248,242,0.55)', fontSize: 15, marginTop: 6, letterSpacing: 0.5 }}>
              Extraordinary stays await
            </Text>
          </View>

          {/* Form Card */}
          <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border, borderRadius: radius.xl }]}>
            <Text style={[styles.title, { color: colors.text }]}>Welcome back</Text>
            <Text style={{ color: colors.textMuted, fontSize: 14, marginBottom: 28 }}>Sign in to continue your journey</Text>

            <Input
              label="Email"
              placeholder="your@email.com"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              icon="mail-outline"
              error={errors.email}
            />
            <Input
              label="Password"
              placeholder="Enter your password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
              icon="lock-closed-outline"
              rightIcon={showPassword ? 'eye-off-outline' : 'eye-outline'}
              onRightIconPress={() => setShowPassword(!showPassword)}
              error={errors.password}
            />

            <TouchableOpacity
              onPress={() => navigation.navigate('ForgotPassword')}
              style={{ alignSelf: 'flex-end', marginBottom: 24, marginTop: -4 }}
            >
              <Text style={{ color: colors.primary, fontSize: 13, fontWeight: '600' }}>Forgot password?</Text>
            </TouchableOpacity>

            <Button title="Sign In" onPress={handleLogin} loading={isLoading} style={{ marginBottom: 16 }} />

            <View style={styles.dividerRow}>
              <View style={[styles.dividerLine, { backgroundColor: colors.border }]} />
              <Text style={{ color: colors.textMuted, fontSize: 12, marginHorizontal: 12 }}>OR</Text>
              <View style={[styles.dividerLine, { backgroundColor: colors.border }]} />
            </View>

            <TouchableOpacity style={[styles.socialBtn, { borderColor: colors.border, backgroundColor: colors.surface, borderRadius: radius.lg }]}>
              <Ionicons name="logo-google" size={20} color={colors.text} />
              <Text style={{ color: colors.text, fontWeight: '600', fontSize: 15, marginLeft: 10 }}>Continue with Google</Text>
            </TouchableOpacity>
          </View>

          {/* Footer */}
          <View style={styles.footer}>
            <Text style={{ color: 'rgba(255,248,242,0.55)', fontSize: 14 }}>Don't have an account? </Text>
            <TouchableOpacity onPress={() => navigation.navigate('Register')}>
              <Text style={{ color: colors.primary, fontWeight: '700', fontSize: 14 }}>Sign Up</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </LinearGradient>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  scroll: { flexGrow: 1, padding: 24, paddingTop: 60 },
  hero: { alignItems: 'center', marginBottom: 36 },
  logoRing: { width: 72, height: 72, borderRadius: 36, borderWidth: 2, alignItems: 'center', justifyContent: 'center', marginBottom: 14 },
  brand: { fontSize: 32, fontWeight: '900', letterSpacing: 2 },
  card: { padding: 24, borderWidth: 1 },
  title: { fontSize: 26, fontWeight: '800', marginBottom: 4 },
  dividerRow: { flexDirection: 'row', alignItems: 'center', marginVertical: 20 },
  dividerLine: { flex: 1, height: 1 },
  socialBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', height: 52, borderWidth: 1 },
  footer: { flexDirection: 'row', justifyContent: 'center', marginTop: 28, marginBottom: 16 },
});

export default LoginScreen;
