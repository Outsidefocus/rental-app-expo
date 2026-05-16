// src/screens/Auth/RegisterScreen.tsx
import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, KeyboardAvoidingView, Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../hooks/useTheme';
import { useAuthStore } from '../../store/useStore';
import { Button, Input } from '../../components/common';
import Toast from 'react-native-toast-message';

const RegisterScreen = ({ navigation }: any) => {
  const { colors, radius } = useTheme();
  const { register, isLoading } = useAuthStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (name.trim().length < 2) e.name = 'Name must be at least 2 characters';
    if (!email.includes('@')) e.email = 'Enter a valid email';
    if (password.length < 6) e.password = 'Password must be at least 6 characters';
    if (password !== confirm) e.confirm = 'Passwords do not match';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleRegister = async () => {
    if (!validate()) return;
    const success = await register(name, email, password);
    if (!success) {
      Toast.show({ type: 'error', text1: 'Registration failed', text2: 'Please try again.' });
    }
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <LinearGradient colors={['#1A0E0A', '#2E1C15', '#1A0E0A']} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
            <Ionicons name="arrow-back" size={24} color="#FFF8F2" />
          </TouchableOpacity>

          <View style={styles.hero}>
            <Text style={[styles.brand, { color: '#FFF8F2' }]}>Create Account</Text>
            <Text style={{ color: 'rgba(255,248,242,0.55)', fontSize: 15, marginTop: 6 }}>
              Join thousands of travelers
            </Text>
          </View>

          <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border, borderRadius: radius.xl }]}>
            <Input label="Full Name" placeholder="Alex Rivera" value={name} onChangeText={setName} icon="person-outline" error={errors.name} />
            <Input label="Email" placeholder="your@email.com" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" icon="mail-outline" error={errors.email} />
            <Input label="Password" placeholder="Min. 6 characters" value={password} onChangeText={setPassword} secureTextEntry={!showPassword} icon="lock-closed-outline" rightIcon={showPassword ? 'eye-off-outline' : 'eye-outline'} onRightIconPress={() => setShowPassword(!showPassword)} error={errors.password} />
            <Input label="Confirm Password" placeholder="Repeat your password" value={confirm} onChangeText={setConfirm} secureTextEntry icon="shield-checkmark-outline" error={errors.confirm} />

            <Text style={{ color: colors.textMuted, fontSize: 12, marginBottom: 20, lineHeight: 18 }}>
              By signing up you agree to our{' '}
              <Text style={{ color: colors.primary }}>Terms of Service</Text> and{' '}
              <Text style={{ color: colors.primary }}>Privacy Policy</Text>.
            </Text>

            <Button title="Create Account" onPress={handleRegister} loading={isLoading} />
          </View>

          <View style={styles.footer}>
            <Text style={{ color: 'rgba(255,248,242,0.55)', fontSize: 14 }}>Already have an account? </Text>
            <TouchableOpacity onPress={() => navigation.navigate('Login')}>
              <Text style={{ color: colors.primary, fontWeight: '700', fontSize: 14 }}>Sign In</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </LinearGradient>
    </KeyboardAvoidingView>
  );
};

// ─── ForgotPassword ──────────────────────────────────────────────────────────
export const ForgotPasswordScreen = ({ navigation }: any) => {
  const { colors, radius } = useTheme();
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!email.includes('@')) return;
    setLoading(true);
    await new Promise(r => setTimeout(r, 1000));
    setLoading(false);
    setSent(true);
  };

  return (
    <LinearGradient colors={['#1A0E0A', '#2E1C15', '#1A0E0A']} style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color="#FFF8F2" />
        </TouchableOpacity>

        <View style={styles.hero}>
          <View style={[styles.iconCircle, { borderColor: colors.primary }]}>
            <Ionicons name="key-outline" size={30} color={colors.primary} />
          </View>
          <Text style={[styles.brand, { color: '#FFF8F2' }]}>Reset Password</Text>
          <Text style={{ color: 'rgba(255,248,242,0.55)', fontSize: 15, marginTop: 6, textAlign: 'center', paddingHorizontal: 20 }}>
            Enter your email and we'll send you a reset link
          </Text>
        </View>

        {sent ? (
          <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border, borderRadius: radius.xl, alignItems: 'center', padding: 32 }]}>
            <Ionicons name="checkmark-circle" size={60} color={colors.success} style={{ marginBottom: 16 }} />
            <Text style={{ color: colors.text, fontSize: 20, fontWeight: '800', marginBottom: 8 }}>Email Sent!</Text>
            <Text style={{ color: colors.textMuted, textAlign: 'center', lineHeight: 22 }}>
              Check your inbox for a link to reset your password.
            </Text>
            <Button title="Back to Login" onPress={() => navigation.navigate('Login')} style={{ marginTop: 24, width: '100%' }} />
          </View>
        ) : (
          <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border, borderRadius: radius.xl }]}>
            <Input label="Email Address" placeholder="your@email.com" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" icon="mail-outline" />
            <Button title="Send Reset Link" onPress={handleSubmit} loading={loading} style={{ marginTop: 8 }} />
          </View>
        )}
      </ScrollView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  scroll: { flexGrow: 1, padding: 24, paddingTop: 60 },
  backBtn: { marginBottom: 20 },
  hero: { alignItems: 'center', marginBottom: 32 },
  brand: { fontSize: 28, fontWeight: '900', letterSpacing: 1 },
  card: { padding: 24, borderWidth: 1 },
  footer: { flexDirection: 'row', justifyContent: 'center', marginTop: 24, marginBottom: 16 },
  iconCircle: { width: 68, height: 68, borderRadius: 34, borderWidth: 2, alignItems: 'center', justifyContent: 'center', marginBottom: 14 },
});

export default RegisterScreen;
