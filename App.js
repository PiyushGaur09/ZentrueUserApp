// import {View, Text} from 'react-native';
// import React from 'react';

// const App = () => {
//   return (
//     <View>
//       <Text>App</Text>
//     </View>
//   );
// };

// export default App;

import React from 'react';
import {StatusBar, StyleSheet} from 'react-native';
import {SafeAreaProvider, SafeAreaView} from 'react-native-safe-area-context';
import RootNavigator from './src/navigation/RootNavigation';

// Import your root navigator — adjust path as needed

const App = () => {
  return (
    <SafeAreaProvider>
      {/* SafeAreaView ensures content avoids notches / status-bar areas */}
      <SafeAreaView style={styles.safeArea}>
        {/* You can customize the StatusBar as needed */}
        <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
        {/* RootNavigation should contain your NavigationContainer */}
        <RootNavigator />
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#ffffff', // match your app background
  },
});

export default App;
