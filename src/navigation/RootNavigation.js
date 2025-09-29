import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import SplashScreen from '../screens/Splash';
import Home from '../screens/Home';
import HelpSupportScreen from '../screens/HelpSupportScreen';
import LoginScreen from '../screens/LoginScreen';
import OtpScreen from '../screens/OtpScreen';
import EnterNameScreen from '../screens/EnterNameScreen';
import NotificationsScreen from '../screens/NotificationsScreen';
import BottomNavigation from './BottomNavigation';
import SelectTime from '../screens/SelectTime';
import SeeMore from '../screens/SeeMore';
import ProductDetail from '../screens/ProductDetail';
import ReviewAndRating from '../screens/Review&Rating';
import Booking from '../screens/Booking';
import EditProfile from '../screens/EditProfile';

const Stack = createNativeStackNavigator();

export default function RootNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{headerShown: false}}>
        {/* <Stack.Screen name="Splash" component={SplashScreen} /> */}
        {/* <Stack.Screen name="Home" component={Home} /> */}

        {/* <Stack.Screen name="LoginScreen" component={LoginScreen} /> */}
        {/* <Stack.Screen name="OtpScreen" component={OtpScreen} /> */}
        {/* <Stack.Screen name="EnterNameScreen" component={EnterNameScreen} /> */}
        {/* <Stack.Screen name="Home" component={Home} /> */}
        {/* <Stack.Screen name="SelectTime" component={SelectTime} /> */}
        <Stack.Screen name="BottomNavigation" component={BottomNavigation} />
        <Stack.Screen name="SeeMore" component={SeeMore} />
        <Stack.Screen name="ProductDetail" component={ProductDetail} />
        <Stack.Screen name="ReviewAndRating" component={ReviewAndRating} />
        <Stack.Screen
          name="NotificationsScreen"
          component={NotificationsScreen}
        />
        <Stack.Screen name="HelpSupportScreen" component={HelpSupportScreen} />
        <Stack.Screen name="Booking" component={Booking} />
        <Stack.Screen name="EditProfile" component={EditProfile} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
