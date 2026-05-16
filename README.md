# StayLux — House Rental App 🏡

A full-featured React Native (Expo) property rental app inspired by Airbnb, built with TypeScript, Zustand, React Query, and a warm luxury design system.

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start Expo
npx expo start

# 3. Scan QR code with Expo Go app (iOS/Android)
#    or press 'i' for iOS simulator / 'a' for Android emulator
```

---

## 📁 Project Structure

```
staylux-rental-app/
├── App.tsx                          # Root entry point
├── app.json                         # Expo config
├── babel.config.js
├── tsconfig.json
└── src/
    ├── types/index.ts               # All TypeScript types
    ├── constants/
    │   ├── theme.ts                 # Colors, spacing, shadows
    │   └── mockData.ts              # Mock properties, users, bookings
    ├── store/
    │   └── useStore.ts              # Zustand (auth + app state)
    ├── services/
    │   └── api.ts                   # Axios service layer + JWT interceptors
    ├── hooks/
    │   └── useTheme.ts              # Theme hook + React Query hooks
    ├── navigation/
    │   └── AppNavigator.tsx         # Stack + Tab navigation
    ├── components/
    │   ├── common/index.tsx         # Button, Input, Skeleton, StarRating, Badge
    │   └── home/
    │       ├── PropertyCard.tsx     # 3 variants: default, featured, compact
    │       └── SearchBar.tsx        # Search + filter modal
    └── screens/
        ├── Auth/
        │   ├── LoginScreen.tsx
        │   ├── RegisterScreen.tsx
        │   └── (ForgotPasswordScreen exported from Register)
        ├── Home/
        │   ├── HomeScreen.tsx       # Main feed with carousel + filters
        │   └── FavoritesScreen.tsx
        ├── Property/
        │   └── PropertyDetailScreen.tsx  # Gallery, host, amenities, reviews
        ├── Booking/
        │   ├── BookingFlowScreen.tsx     # Date picker + price breakdown
        │   ├── BookingConfirmScreen.tsx  # Payment UI + confirmation
        │   └── BookingsScreen.tsx        # My trips with status tabs
        ├── Profile/
        │   └── ProfileScreen.tsx         # Edit profile, settings, dark mode
        └── Host/
            └── HostDashboardScreen.tsx   # Dashboard + AddPropertyScreen (3-step)
```

---

## 🛠 Tech Stack

| Library | Purpose |
|---|---|
| Expo ~51 | Build toolchain |
| React Navigation 6 | Stack + Tab navigation |
| Zustand | Global state (auth, favorites, bookings) |
| React Query | Server state + caching |
| Axios | HTTP client + JWT interceptors |
| expo-image | Optimised image loading |
| expo-linear-gradient | Gradient overlays |
| react-native-reanimated | Animations |
| react-native-toast-message | Toast notifications |

---

## 🔑 Test Login

On the Login screen enter **any email** and a password of **6+ characters** to sign in with the mock user.

---

## 🌐 Connecting a Real Backend

Edit `src/services/api.ts`:

```ts
const BASE_URL = 'https://your-api.com/v1'; // ← change this
```

Then uncomment the real API calls and remove the mock `await this.delay()` lines.

