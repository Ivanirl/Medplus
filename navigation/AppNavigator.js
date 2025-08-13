import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import React from 'react';
import { Text } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

// Import your screens
import HomeScreen from '../screens/HomeScreen';
import MedicationsScreen from '../screens/MedicationsScreen';
import ChatScreen from '../screens/ChatScreen';
import ProfileScreen from '../screens/ProfileScreen';
import MedicationDetailScreen from '../screens/MedicationDetailScreen';
import PaymentScreen from '../screens/PaymentScreen';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

const MedicationsStack = () => (
  <Stack.Navigator>
    <Stack.Screen name="MedicationsList" component={MedicationsScreen} />
    <Stack.Screen name="MedicationDetail"       options={{ 
        headerTitle: '', // Empty title but keep header space
        headerBackTitle: 'Back' // Custom back button text
      }} component={MedicationDetailScreen} />
    <Stack.Screen name="Payment" component={PaymentScreen} />
  </Stack.Navigator>
);

const AppNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ color, size }) => {
          let iconName;

          if (route.name === 'Home') {
            iconName = 'home';
          } else if (route.name === 'Medications') {
            iconName = 'pill';
          } else if (route.name === 'Chat') {
            iconName = 'message-text';
          } else if (route.name === 'Profile') {
            iconName = 'account';
          }

          return <Icon name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#3a7bd5',
        tabBarInactiveTintColor: 'gray',
      })}
    >
      <Tab.Screen name="Home" options={{ 
        headerTitle: 'MedPal', // Empty title but keep header space
        headerBackTitle: 'Back' // Custom back button text
      }} component={HomeScreen} />
      <Tab.Screen name="Medications" options={{ 
        headerTitle: 'MedPal', // Empty title but keep header space
        headerBackTitle: 'Back' // Custom back button text
      }} component={MedicationsStack} />
      <Tab.Screen name="Chat" component={ChatScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
};

export default AppNavigator;