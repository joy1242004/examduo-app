import React from 'react';
import { StyleSheet, View } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import HomeScreen from '../screens/HomeScreen';
import PlaceholderScreen from '../screens/PlaceholderScreen';
import PracticeWebViewScreen from '../screens/PracticeWebViewScreen';
import { colors } from '../theme';
import type { RootStackParamList, TabParamList } from './types';

const Tab = createBottomTabNavigator<TabParamList>();
const Stack = createNativeStackNavigator<RootStackParamList>();

type TabIconKey = keyof TabParamList;

const tabConfig: Record<
  TabIconKey,
  { label: string; activeIcon: keyof typeof Ionicons.glyphMap; inactiveIcon: keyof typeof Ionicons.glyphMap }
> = {
  Home: {
    label: 'Home',
    activeIcon: 'home',
    inactiveIcon: 'home-outline',
  },
  MyCourses: {
    label: 'My Courses',
    activeIcon: 'reader',
    inactiveIcon: 'reader-outline',
  },
  Scoreboard: {
    label: 'Scoreboard',
    activeIcon: 'trophy',
    inactiveIcon: 'trophy-outline',
  },
  Community: {
    label: 'Community',
    activeIcon: 'people',
    inactiveIcon: 'people-outline',
  },
  Profile: {
    label: 'Profile',
    activeIcon: 'person',
    inactiveIcon: 'person-outline',
  },
};

const MyCoursesTab = () => <PlaceholderScreen title="My Courses" icon="reader-outline" />;
const ScoreboardTab = () => <PlaceholderScreen title="Scoreboard" icon="trophy-outline" />;
const CommunityTab = () => <PlaceholderScreen title="Community" icon="people-outline" />;
const ProfileTab = () => <PlaceholderScreen title="Profile" icon="person-outline" />;

function Tabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => {
        const item = tabConfig[route.name as TabIconKey];
        return {
          headerShown: false,
          tabBarActiveTintColor: colors.primaryDeep,
          tabBarInactiveTintColor: colors.textMuted,
          tabBarLabelStyle: styles.tabLabel,
          tabBarStyle: styles.tabBar,
          tabBarLabel: item.label,
          tabBarIcon: ({ focused, color }) => (
            <Ionicons
              name={focused ? item.activeIcon : item.inactiveIcon}
              size={24}
              color={color}
            />
          ),
        };
      }}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="MyCourses" component={MyCoursesTab} />
      <Tab.Screen name="Scoreboard" component={ScoreboardTab} />
      <Tab.Screen name="Community" component={CommunityTab} />
      <Tab.Screen name="Profile" component={ProfileTab} />
    </Tab.Navigator>
  );
}

export default function RootNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Tabs" component={Tabs} />
      <Stack.Screen name="Practice" component={PracticeWebViewScreen} />
    </Stack.Navigator>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: '#ffffff',
    borderTopColor: colors.borderLight,
    borderTopWidth: 1,
    height: 64,
    paddingBottom: 8,
    paddingTop: 6,
    elevation: 8,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: -2 },
    shadowRadius: 6,
  },
  tabLabel: {
    fontSize: 11,
    fontWeight: '700',
    marginTop: -2,
  },
});
