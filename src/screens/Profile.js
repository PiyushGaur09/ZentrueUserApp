// // Profile.js
// import React from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   TouchableOpacity,
//   Image,
//   ScrollView,
//   StatusBar,
//   Platform,
// } from 'react-native';
// import {SafeAreaView} from 'react-native-safe-area-context';
// import Icon from 'react-native-vector-icons/MaterialIcons';
// import Ionicons from 'react-native-vector-icons/Ionicons';

// const MENU_ITEMS = [
//   {id: 'edit', label: 'Edit Profile'},
//   {id: 'notifications', label: 'Notifications'},
//   {id: 'coupons', label: 'Your Coupons'},
//   {id: 'help', label: 'Help & Support'},
//   {id: 'share', label: 'Share You App'},
//   {id: 'logout', label: 'Logout'},
// ];

// const Profile = ({navigation}) => {
//   const onBack = () => {
//     if (navigation && navigation.goBack) navigation.goBack();
//   };

//   const onPressItem = item => {
//     // replace with real navigation/handlers
//     console.log('pressed', item.id);
//   };

//   return (
//     <SafeAreaView style={styles.safe}>
//       {/* <StatusBar
//         barStyle="light-content"
//         backgroundColor="#8337B2"
//         translucent={false}
//       /> */}

//       <View style={styles.container}>
//         {/* Purple top area */}
//         <TouchableOpacity
//           activeOpacity={0.8}
//           style={styles.backCircle}
//           onPress={onBack}>
//           <Ionicons name="arrow-back" size={22} color="#111" />
//         </TouchableOpacity>

//         {/* Only logo centered in header */}
//         <View style={styles.logoWrap}>
//           <Image
//             source={require('../assests/logo2.png')} // <-- replace with your logo path
//             style={styles.logo}
//             resizeMode="contain"
//           />
//         </View>

//         {/* White content container (overlapping) */}
//         <View style={styles.content}>
//           <ScrollView
//             contentContainerStyle={styles.scrollInner}
//             showsVerticalScrollIndicator={false}>
//             <Text style={styles.sectionTitle}>More Details :</Text>

//             {MENU_ITEMS.map(item => (
//               <TouchableOpacity
//                 key={item.id}
//                 style={styles.menuItem}
//                 activeOpacity={0.8}
//                 onPress={() => onPressItem(item)}>
//                 <Text style={styles.menuLabel}>{item.label}</Text>
//                 <Icon name="chevron-right" size={26} color="#7a6b7f" />
//               </TouchableOpacity>
//             ))}
//           </ScrollView>
//         </View>
//       </View>
//     </SafeAreaView>
//   );
// };

// const styles = StyleSheet.create({
//   safe: {flex: 1, backgroundColor: '#7338D2'},
//   container: {flex: 1, backgroundColor: '#7338D2'},

//   topArea: {
//     height: 220,
//     paddingHorizontal: 20,
//     // center contents (logo) horizontally & vertically
//     alignItems: 'center',
//     justifyContent: 'center',
//     position: 'relative',
//     paddingTop: Platform.OS === 'android' ? 12 : 20,
//   },

//   backCircle: {
//     position: 'absolute',
//     left: 18,
//     top: Platform.OS === 'android' ? 12 : 18,
//     width: 46,
//     height: 46,
//     borderRadius: 23,
//     backgroundColor: '#fff',
//     justifyContent: 'center',
//     alignItems: 'center',
//     // subtle shadow
//     ...Platform.select({
//       ios: {
//         shadowColor: '#000',
//         shadowOpacity: 0.09,
//         shadowRadius: 6,
//         shadowOffset: {width: 0, height: 4},
//       },
//       android: {elevation: 4},
//     }),
//   },

//   logoWrap: {
//     alignItems: 'center',
//     justifyContent: 'center',
//   },

//   // fixed size logo to keep it centered and not stretched
//   logo: {
//     width: '50%',
//     height: 250,
//   },

//   content: {
//     flex: 1,
//     backgroundColor: '#fff',
//     borderTopLeftRadius: 24,
//     borderTopRightRadius: 24,
//     // marginTop: -36, // lift to overlap header
//     paddingTop: 22,
//   },

//   scrollInner: {
//     paddingHorizontal: 18,
//     paddingBottom: 36,
//   },

//   sectionTitle: {
//     fontSize: 14,
//     color: '#111',
//     marginBottom: 14,
//     fontWeight: '600',
//   },

//   menuItem: {
//     backgroundColor: '#F6F2F6',
//     borderRadius: 12,
//     paddingVertical: 14,
//     paddingHorizontal: 16,
//     marginBottom: 14,
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     borderWidth: 1,
//     borderColor: '#efe6ef',
//     // subtle card shadow
//     ...Platform.select({
//       ios: {
//         shadowColor: '#000',
//         shadowOpacity: 0.05,
//         shadowRadius: 6,
//         shadowOffset: {width: 0, height: 3},
//       },
//       android: {elevation: 2},
//     }),
//   },

//   menuLabel: {
//     fontSize: 15,
//     color: '#2b2b2b',
//   },
// });

// export default Profile;

// Profile.js
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
  Platform,
  Alert,
  Share,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';

const MENU_ITEMS = [
  {id: 'edit', label: 'Edit Profile'},
  {id: 'notifications', label: 'Notifications'},
  {id: 'coupons', label: 'Your Coupons'},
  {id: 'help', label: 'Help & Support'},
  {id: 'share', label: 'Share You App'},
  {id: 'logout', label: 'Logout'},
];

const Profile = ({navigation}) => {
  const onBack = () => {
    if (navigation && navigation.goBack) navigation.goBack();
  };

  /**
   * Map menu item ids to your navigator route names.
   * Update these values to match your actual navigator route names.
   */
  const routeMap = {
    edit: 'EditProfile', // screen to edit profile
    notifications: 'NotificationsScreen', // notifications screen
    coupons: 'Coupons', // coupons screen
    help: 'HelpSupportScreen', // help & support screen
    share: null, // handled separately with Share API
    logout: null, // handled separately (confirmation + clear storage)
  };

  const onPressItem = async item => {
    try {
      if (!item || !item.id) return;

      if (item.id === 'share') {
        // share app link (adjust message/link as needed)
        await Share.share({
          message:
            'Check out BeingPetz — download the app: https://play.google.com/store/apps/details?id=com.being_petz',
          title: 'Share BeingPetz',
        });
        return;
      }

      if (item.id === 'logout') {
        // confirm logout
        Alert.alert('Logout', 'Are you sure you want to logout?', [
          {text: 'Cancel', style: 'cancel'},
          {
            text: 'Logout',
            style: 'destructive',
            onPress: async () => {
              try {
                // remove stored user data (adjust keys as needed)
                // await AsyncStorage.clear();

                // // reset navigation stack to Auth/Login screen
                // // Change 'Auth' to the name of your auth/login route
                // navigation.reset({
                //   index: 0,
                //   routes: [{name: 'Auth'}],
                // });
                Alert.alert('Logout Pressed')
              } catch (err) {
                console.warn('Logout error', err);
                // fallback navigation
                navigation.navigate('Auth');
              }
            },
          },
        ]);
        return;
      }

      const routeName = routeMap[item.id];
      if (routeName) {
        navigation.navigate(routeName, {from: 'Profile'});
      } else {
        console.warn(`No route mapped for menu item id="${item.id}"`);
        // optional fallback: open a generic screen
        // navigation.navigate('GenericScreen', {title: item.label});
      }
    } catch (err) {
      console.error('onPressItem error', err);
      Alert.alert('Error', 'Something went wrong');
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        {/* Purple top area */}
        <TouchableOpacity
          activeOpacity={0.8}
          style={styles.backCircle}
          onPress={onBack}>
          <Ionicons name="arrow-back" size={22} color="#111" />
        </TouchableOpacity>

        {/* Only logo centered in header */}
        <View style={styles.logoWrap}>
          <Image
            source={require('../assests/logo2.png')} // <-- replace with your logo path
            style={styles.logo}
            resizeMode="contain"
          />
        </View>

        {/* White content container (overlapping) */}
        <View style={styles.content}>
          <ScrollView
            contentContainerStyle={styles.scrollInner}
            showsVerticalScrollIndicator={false}>
            <Text style={styles.sectionTitle}>More Details :</Text>

            {MENU_ITEMS.map(item => (
              <TouchableOpacity
                key={item.id}
                style={styles.menuItem}
                activeOpacity={0.8}
                onPress={() => onPressItem(item)}>
                <Text style={styles.menuLabel}>{item.label}</Text>
                <Icon name="chevron-right" size={26} color="#7a6b7f" />
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {flex: 1, backgroundColor: '#7338D2'},
  container: {flex: 1, backgroundColor: '#7338D2'},

  topArea: {
    height: 220,
    paddingHorizontal: 20,
    // center contents (logo) horizontally & vertically
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    paddingTop: Platform.OS === 'android' ? 12 : 20,
  },

  backCircle: {
    position: 'absolute',
    left: 18,
    top: Platform.OS === 'android' ? 12 : 18,
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    // subtle shadow
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOpacity: 0.09,
        shadowRadius: 6,
        shadowOffset: {width: 0, height: 4},
      },
      android: {elevation: 4},
    }),
  },

  logoWrap: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  // fixed size logo to keep it centered and not stretched
  logo: {
    width: '50%',
    height: 250,
  },

  content: {
    flex: 1,
    backgroundColor: '#fff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    // marginTop: -36, // lift to overlap header
    paddingTop: 22,
  },

  scrollInner: {
    paddingHorizontal: 18,
    paddingBottom: 36,
  },

  sectionTitle: {
    fontSize: 14,
    color: '#111',
    marginBottom: 14,
    fontWeight: '600',
  },

  menuItem: {
    backgroundColor: '#F6F2F6',
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 16,
    marginBottom: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#efe6ef',
    // subtle card shadow
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOpacity: 0.05,
        shadowRadius: 6,
        shadowOffset: {width: 0, height: 3},
      },
      android: {elevation: 2},
    }),
  },

  menuLabel: {
    fontSize: 15,
    color: '#2b2b2b',
  },
});

export default Profile;
