import { createDrawerNavigator } from '@react-navigation/drawer';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../config/firebase';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../styles/theme';

import ProfileScreen from '../screens/ProfileScreen';
import ChatScreen from '../screens/ChatScreen';
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import SplashScreen from '../screens/SplashScreen';
import useFirestore from '../hooks/useFirestore';

import HistoryScreen from '../screens/HistoryScreen';

const Drawer = createDrawerNavigator();
const Stack = createNativeStackNavigator();

function DrawerTabs() {
  return (
    <Drawer.Navigator
      screenOptions={{
        headerShown: true,

        // ── Header ──────────────────────────────────────
        headerStyle: {
          backgroundColor: theme.bg.secondary,
          borderBottomWidth: 0.5,
          borderBottomColor: theme.border,
        },
        headerTintColor: theme.text.secondary,
        headerTitleStyle: {
          fontSize: 25,
          fontWeight: '500',
          color: theme.text.secondary,
        },
        headerTitleAlign: 'center',

        // Header left — hamburger
        headerLeftContainerStyle: { paddingLeft: 8 },
        headerRightContainerStyle: { paddingRight: 8 },

        // ── Drawer ──────────────────────────────────────
        drawerStyle: {
          backgroundColor: theme.bg.secondary,
          width: 260,
          borderRightWidth: 0.5,
          borderRightColor: theme.border,
        },
        drawerActiveTintColor: theme.accent,
        drawerInactiveTintColor: theme.text.hint,
        drawerActiveBackgroundColor: theme.bg.tertiary,
        drawerInactiveBackgroundColor: 'transparent',
        drawerItemStyle: {
          borderRadius: 10,
          marginHorizontal: 8,
          marginVertical: 10,
        },
        drawerLabelStyle: {
          fontSize: 13,
          fontWeight: '500',
        },

        // ── Drawer header (top section above items) ────
        drawerType: 'front',
      }}

      drawerContent={(props) => <CustomDrawerContent {...props} />}
    >
      <Drawer.Screen
        name="Chat"
        component={ChatScreen}
        options={{
          drawerIcon: ({ color, size }) => (
            <Ionicons name="chatbubble-ellipses-outline" size={size} color={color} />
          ),
          headerTitle: 'Chat',
          headerRight: () => (
            <View style={{ flexDirection: 'row', gap: 14, paddingRight: 8 }}>
              <Ionicons name="notifications-outline" size={20} color={theme.text.hint} />
              <Ionicons name="ellipsis-horizontal" size={20} color={theme.text.hint} />
            </View>
          ),
        }}
      />
      <Drawer.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          drawerIcon: ({ color, size }) => (
            <Ionicons name="person-outline" size={size} color={color} />
          ),
          headerTitle: 'Profile',
        }}
      />
      <Drawer.Screen
      name="History"
      component={HistoryScreen}
      options={{
      drawerIcon: ({ color, size }) => (
      <Ionicons name="time-outline" size={size} color={color} />
    ),
    headerTitle: 'Chat History',
  }}/>
    </Drawer.Navigator>
  );
}

// ── Custom drawer content with avatar header ───────────────────────────────

function CustomDrawerContent(props: any) {
    const { handleLogout } = useFirestore();
    
        const onLogout = async () => {
            await handleLogout();
            navigation.navigate("Splash" as never);
        }
  return (
    <View style={{ flex: 1 }}>

      {/* Drawer top — avatar + name */}
      <View style={drawerStyles.drawerTop}>
        <View style={drawerStyles.drawerAvatar}>
          <Ionicons name="person-outline" size={28} color={theme.accent} />
        </View>
        
      </View>

      {/* Divider */}
      <View style={drawerStyles.divider} />

      {/* Nav items */}
      <TouchableOpacity
        style={[
          drawerStyles.navItem,
          props.state.index === 0 && drawerStyles.navItemActive,
        ]}
        onPress={() => props.navigation.navigate('Chat')}
      >
        <Ionicons
          name="chatbubble-ellipses-outline"
          size={18}
          color={props.state.index === 0 ? theme.accent : theme.text.hint}
        />
        <Text style={[
          drawerStyles.navLabel,
          props.state.index === 0 && drawerStyles.navLabelActive,
        ]}>
          Chat
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[
          drawerStyles.navItem,
          props.state.index === 1 && drawerStyles.navItemActive,
        ]}
        onPress={() => props.navigation.navigate('Profile')}
      >
        <Ionicons
          name="person-outline"
          size={18}
          color={props.state.index === 1 ? theme.accent : theme.text.hint}
        />
        <Text style={[
          drawerStyles.navLabel,
          props.state.index === 1 && drawerStyles.navLabelActive,
        ]}>
          Profile
        </Text>
      </TouchableOpacity>
        <TouchableOpacity
        style={[
          drawerStyles.navItem,
          props.state.index === 0 && drawerStyles.navItemActive,
        ]}
        onPress={() => props.navigation.navigate('History')}
      >
        <Ionicons
          name="chatbubble-ellipses-outline"
          size={18}
          color={props.state.index === 0 ? theme.accent : theme.text.hint}
        />
        <Text style={[
          drawerStyles.navLabel,
          props.state.index === 0 && drawerStyles.navLabelActive,
        ]}>
          Chat History
        </Text>
      </TouchableOpacity>

      {/* Bottom — sign out */}
      <View style={{ flex: 1 }} />
      <View style={drawerStyles.divider} />
      <TouchableOpacity style={drawerStyles.signOutBtn} onPress={onLogout}>
        <Ionicons name="log-out-outline" size={18} color={theme.danger} />
        <Text style={drawerStyles.signOutText}>Sign Out</Text>
      </TouchableOpacity>
    </View>
  );
}

const drawerStyles = StyleSheet.create({
  drawerTop: {
    backgroundColor: theme.bg.secondary,
    padding: 20,
    paddingTop: 48,
    alignItems: 'center',
    gap: 6,
  },
  drawerAvatar: {
    width: 64, height: 64, borderRadius: 32,
    backgroundColor: theme.bg.primary,
    borderWidth: 2, borderColor: theme.blue,
    alignItems: 'center', justifyContent: 'center',
    marginBottom: 4,
  },
  drawerName: {
    fontSize: 14, fontWeight: '500',
    color: theme.text.primary,
  },
  drawerEmail: {
    fontSize: 11, color: theme.text.hint,
  },
  divider: {
    height: 0.5,
    backgroundColor: theme.border,
    marginVertical: 8,
    marginHorizontal: 16,
  },
  navItem: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    marginHorizontal: 8, borderRadius: 10,
    paddingHorizontal: 14, paddingVertical: 12,
  },
  navItemActive: {
    backgroundColor: theme.bg.tertiary,
  },
  navLabel: {
    fontSize: 13, fontWeight: '500',
    color: theme.text.hint,
  },
  navLabelActive: {
    color: theme.accent,
  },
  signOutBtn: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    margin: 8, borderRadius: 10,
    paddingHorizontal: 14, paddingVertical: 12,
    marginBottom: 24,
  },
  signOutText: {
    fontSize: 13, fontWeight: '500',
    color: theme.danger,
  },
});

// ── Main navigator ─────────────────────────────────────────────────────────

export default function AppNavigator() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  if (loading) return null;

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {user ? (
        <Stack.Screen name="Main" component={DrawerTabs} />
      ) : (
        <>
          <Stack.Screen name="Splash" component={SplashScreen} />
          <Stack.Screen name="Login" component={LoginScreen} />
          <Stack.Screen name="Register" component={RegisterScreen} />
        </>
      )}
    </Stack.Navigator>
  );
}