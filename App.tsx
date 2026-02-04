// App.tsx
import 'react-native-gesture-handler';

import React from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { enableScreens } from 'react-native-screens';
enableScreens();

import { Provider } from 'react-redux';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import store from './src/Store';
import Contacts from './src/Contacts';
import Favorites from './src/Favorites';
import ProfileContact from './src/ProfileContact';

import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
const Stack = createStackNavigator();

const ContactsStack = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen 
        name="ContactsList" 
        component={Contacts} 
        options={{ title: 'Contacts' }}
      />
      <Stack.Screen 
        name="ProfileContact" 
        component={ProfileContact} 
        options={{ title: 'Profile contact' }}
      />
    </Stack.Navigator>
  );
};

const FavoritesStack = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen 
        name="FavoritesList" 
        component={Favorites} 
        options={{ title: 'Favorites' }}
      />
      <Stack.Screen 
        name="ProfileContact" 
        component={ProfileContact} 
        options={{ title: 'Profile contact' }}
      />
    </Stack.Navigator>
  );
};

const Tab = createBottomTabNavigator();

const TabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: '#fff',
        tabBarInactiveTintColor: 'black',
        tabBarStyle: { backgroundColor: 'blue', height: 60, paddingTop:3 },
        headerShown: false, // Ẩn header mặc định của tab
      }}
    >
      <Tab.Screen
        name="ContactsTab"
        component={ContactsStack}
        options={{
          tabBarLabel: 'Contacts',
          tabBarIcon: ({ color, size }) => (
            <Icon name="format-list-bulleted" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="FavoritesTab"
        component={FavoritesStack}
        options={{
          tabBarLabel: 'Favorites',
          tabBarIcon: ({ color, size }) => (
            <Icon name="star" size={size} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

const App = () => {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Provider store={store}>
        <NavigationContainer>
          <TabNavigator />
        </NavigationContainer>
      </Provider>
    </GestureHandlerRootView>
  );
};

export default App;