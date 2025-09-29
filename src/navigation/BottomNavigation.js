import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {View, Image, StyleSheet} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Home from '../screens/Home';
import NearBy from '../screens/NearBy';
import Order from '../screens/Order';
import Profile from '../screens/Profile';

// Import your screens

// Theme Colors
const Colors = {
  orange: '#FF7A00',
  primary: '#7338D2',
};

const Tab = createBottomTabNavigator();

const BottomNavigation = () => {
  return (
    <Tab.Navigator
      screenOptions={({route}) => ({
        headerShown: false,
        tabBarShowLabel: true,
        tabBarStyle: {
          height: 65,
          backgroundColor: '#fff',
          elevation: 5,
          borderTopWidth: 0,
        },
        tabBarLabelStyle: {
          fontSize: 13,
          fontWeight: '600',
          marginBottom: 5,
        },
        tabBarIcon: ({focused, color}) => {
          let iconName;
          let IconComponent = Ionicons;

          if (route.name === 'Home') {
            return (
              <View style={focused ? styles.activeTab : styles.inactiveTab}>
                <Image
                  source={require('../assests/logo.png')}
                  style={{width: 28, height: 28, borderRadius: 6}}
                  resizeMode="cover"
                />
              </View>
            );
          }

          if (route.name === 'NearBy') {
            iconName = 'shirt-outline';
          } else if (route.name === 'Orders') {
            iconName = 'cart-outline';
          } else if (route.name === 'Profile') {
            IconComponent = FontAwesome;
            iconName = 'user-circle';
          }

          return (
            <View style={focused ? styles.activeTab : styles.inactiveTab}>
              <IconComponent name={iconName} size={22} color={color} />
            </View>
          );
        },
        tabBarActiveTintColor: Colors.orange,
        tabBarInactiveTintColor: Colors.primary,
      })}>
      <Tab.Screen name="Home" component={Home} />
      <Tab.Screen name="NearBy" component={NearBy} />
      <Tab.Screen name="Orders" component={Order} />
      <Tab.Screen name="Profile" component={Profile} />
    </Tab.Navigator>
  );
};

export default BottomNavigation;

const styles = StyleSheet.create({
  activeTab: {
    borderRadius: 10,
    padding: 10,
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 40,
    minHeight: 40,
  },
  inactiveTab: {
    padding: 8,
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 40,
    minHeight: 40,
  },
});
