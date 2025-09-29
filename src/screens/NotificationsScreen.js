// import React from 'react';
// import {
//   SafeAreaView,
//   View,
//   Text,
//   StyleSheet,
//   FlatList,
//   Image,
//   TouchableOpacity,
//   StatusBar,
//   Platform,
// } from 'react-native';

// import Ionicons from 'react-native-vector-icons/Ionicons';

// // Dummy data
// const notifications = [
//   {
//     id: '1',
//     title: 'New Voucher Added',
//     description: 'Lorem ipsum dolor sit ametad or consectetur.',
//     time: '1h Ago',
//     logo: 'https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg',
//   },
//   {
//     id: '2',
//     title: 'New Voucher Added',
//     description: 'Lorem ipsum dolor sit ametad or consectetur.',
//     time: '1h Ago',
//     logo: 'https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg',
//   },
//   {
//     id: '3',
//     title: 'New Voucher Added',
//     description: 'Lorem ipsum dolor sit ametad or consectetur.',
//     time: '1h Ago',
//     logo: 'https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg',
//   },
//   {
//     id: '4',
//     title: 'New Voucher Added',
//     description: 'Lorem ipsum dolor sit ametad or consectetur.',
//     time: '1h Ago',
//     logo: 'https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg',
//   },
// ];

// const NotificationScreen = ({navigation}) => {
//   const renderItem = ({item}) => (
//     <View style={styles.card}>
//       <Image
//         source={{uri: item.logo}}
//         style={styles.logo}
//         resizeMode="contain"
//       />
//       <View style={styles.cardContent}>
//         <Text style={styles.title}>{item.title}</Text>
//         <Text style={styles.description}>{item.description}</Text>
//       </View>
//       <Text style={styles.time}>{item.time}</Text>
//     </View>
//   );

//   const handleBack = () => {
//     if (navigation && navigation.goBack) navigation.goBack();
//   };

//   return (
//     <SafeAreaView style={styles.container}>
//       <StatusBar
//         barStyle="light-content"
//         backgroundColor="#7338D2"
//         translucent={false}
//       />

//       {/* Header area with centered logo */}
//       <View style={styles.header}>
//         {/* Back button */}
//         <TouchableOpacity
//           style={styles.backButton}
//           onPress={handleBack}
//           activeOpacity={0.85}>
//           <Ionicons name="arrow-back" size={20} color="#111" />
//         </TouchableOpacity>

//         {/* Centered logo */}
//         <View style={{alignItems: 'center', width: '100%',height:'25%'}}>
//           <Image
//             source={require('../assests/logo2.png')}
//             style={{
//               height: 120,
//               width: 120,
//               // marginVertical: 20,
//             }}
//             resizeMode="contain"
//           />
//         </View>
//       </View>

//       {/* White content container */}
//       <View style={styles.contentContainer}>
//         <View style={styles.notificationsHeader}>
//           <Text style={styles.notificationsText}>Notifications</Text>
//         </View>

//         {/* Notifications List */}
//         <FlatList
//           data={notifications}
//           keyExtractor={item => item.id}
//           renderItem={renderItem}
//           contentContainerStyle={styles.list}
//           showsVerticalScrollIndicator={false}
//         />
//       </View>
//     </SafeAreaView>
//   );
// };

// export default NotificationScreen;

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#7338D2',
//   },
//   header: {
//     backgroundColor: '#7338D2',
//     paddingTop: Platform.OS === 'android' ? 12 : 20,
//     paddingBottom: 6,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   backButton: {
//     position: 'absolute',
//     left: 16,
//     top: Platform.OS === 'android' ? 12 : 20,
//     backgroundColor: '#fff',
//     borderRadius: 22,
//     width: 44,
//     height: 44,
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

//   contentContainer: {
//     backgroundColor: '#fff',
//     flex: 1,
//     marginTop: -10,
//     borderTopRightRadius: 30,
//     borderTopLeftRadius: 30,
//     paddingTop: 18,
//   },

//   notificationsHeader: {
//     marginHorizontal: 20,
//     padding: 12,
//     borderWidth: 1,
//     borderColor: '#ccc',
//     borderRadius: 10,
//     alignItems: 'center',
//   },
//   notificationsText: {
//     fontSize: 16,
//     fontWeight: 'bold',
//   },
//   list: {
//     padding: 20,
//     paddingBottom: 40,
//   },
//   card: {
//     flexDirection: 'row',
//     alignItems: 'flex-start',
//     backgroundColor: '#fff',
//     borderRadius: 10,
//     padding: 12,
//     marginBottom: 15,
//     borderWidth: 1,
//     borderColor: '#ddd',
//   },
//   logo: {
//     width: 40,
//     height: 40,
//     marginRight: 10,
//   },
//   cardContent: {
//     flex: 1,
//   },
//   title: {
//     fontWeight: 'bold',
//     fontSize: 15,
//   },
//   description: {
//     fontSize: 13,
//     color: '#666',
//     marginTop: 4,
//   },
//   time: {
//     fontSize: 12,
//     color: '#888',
//     marginLeft: 10,
//   },
// });

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Platform,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';

// Dummy data
const notifications = [
  {
    id: '1',
    title: 'New Voucher Added',
    description: 'Lorem ipsum dolor sit ametad or consectetur.',
    time: '1h Ago',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg',
  },
  {
    id: '2',
    title: 'New Voucher Added',
    description: 'Lorem ipsum dolor sit ametad or consectetur.',
    time: '1h Ago',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg',
  },
  {
    id: '3',
    title: 'New Voucher Added',
    description: 'Lorem ipsum dolor sit ametad or consectetur.',
    time: '1h Ago',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg',
  },
  {
    id: '4',
    title: 'New Voucher Added',
    description: 'Lorem ipsum dolor sit ametad or consectetur.',
    time: '1h Ago',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg',
  },
];

const NotificationScreen = ({navigation}) => {
  const renderItem = ({item}) => (
    <View style={styles.card}>
      <Image
        source={{uri: item.logo}}
        style={{width: 40, height: 40, marginRight: 10}}
        resizeMode="contain"
      />
      <View style={styles.cardContent}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.description}>{item.description}</Text>
      </View>
      <Text style={styles.time}>{item.time}</Text>
    </View>
  );

  const handleBack = () => {
    if (navigation && navigation.goBack) navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.safe}>
      {/* If you want a StatusBar, uncomment and adjust */}
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#7338D2"
        translucent={false}
      />

      <View style={styles.container}>
        {/* Purple top area (header) - matches Profile.js header */}
        {/* Back circular button */}
        <TouchableOpacity
          activeOpacity={0.8}
          style={styles.backCircle}
          onPress={handleBack}>
          <Ionicons name="arrow-back" size={22} color="#111" />
        </TouchableOpacity>

        {/* Centered logo - same sizing/placement as your Profile.js */}
        <View style={styles.logoWrap}>
          <Image
            source={require('../assests/logo2.png')} // adjust path if needed
            style={styles.logo}
            resizeMode="contain"
          />
        </View>

        {/* White content container (overlapping) */}
        <View style={styles.content}>
          <View style={{paddingHorizontal: 18, paddingTop: 6}}>
            <View style={styles.notificationsHeader}>
              <Text style={styles.notificationsText}>Notifications</Text>
            </View>
          </View>

          {/* Notifications List */}
          <FlatList
            data={notifications}
            keyExtractor={item => item.id}
            renderItem={renderItem}
            contentContainerStyle={styles.list}
            showsVerticalScrollIndicator={false}
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {flex: 1, backgroundColor: '#7338D2'},
  container: {flex: 1, backgroundColor: '#7338D2'},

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
    zIndex: 10,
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
    paddingTop: Platform.OS === 'android' ? 12 : 20,
    paddingHorizontal: 20,
  },

  // keep same sizing as in Profile.js
  logo: {
    width: '50%',
    height: 250,
  },

  content: {
    flex: 1,
    backgroundColor: '#fff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    marginTop: -36, // lift to overlap header like Profile.js
    paddingTop: 22,
  },

  notificationsHeader: {
    marginBottom: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    alignItems: 'center',
    marginHorizontal: 0,
  },
  notificationsText: {
    fontSize: 16,
    fontWeight: 'bold',
  },

  list: {
    paddingHorizontal: 18,
    paddingBottom: 36,
    paddingTop: 6,
  },

  card: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 12,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  // logo: {
  //   width: 40,
  //   height: 40,
  //   marginRight: 10,
  // },
  cardContent: {
    flex: 1,
  },
  title: {
    fontWeight: 'bold',
    fontSize: 15,
  },
  description: {
    fontSize: 13,
    color: '#666',
    marginTop: 4,
  },
  time: {
    fontSize: 12,
    color: '#888',
    marginLeft: 10,
  },
});

export default NotificationScreen;
