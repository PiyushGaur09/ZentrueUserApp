// import React from 'react';
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   StyleSheet,
//   Image,
// } from 'react-native';
// import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

// export default function LoginScreen() {
//   return (
//     <View style={styles.container}>
//       {/* Logo */}
//       <Image
//         source={require('../assests/Splash.png')}
//         style={styles.logo}
//         resizeMode="contain"
//       />

//       <Text style={styles.title}>Services at Your Doorstep.</Text>

//       {/* Phone Input */}
//       <TextInput
//         placeholder="+91 xxxxxxxxxx"
//         style={styles.input}
//         keyboardType="phone-pad"
//       />

//       <TouchableOpacity style={styles.button}>
//         <Text style={styles.buttonText}>Continue</Text>
//       </TouchableOpacity>

//       <Text style={styles.or}>OR</Text>

//       {/* Social login */}
//       <View style={styles.socialRow}>
//         <Icon name="google" size={35} color="#DB4437" />
//         <Icon name="email-outline" size={35} color="#7338D2" />
//       </View>

//       <Text style={styles.footerText}>
//         By Continuing, You Agree To Our Terms Of Service, Privacy Policy.
//       </Text>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     alignItems: 'center',
//     justifyContent: 'center',
//     backgroundColor: '#fff',
//     padding: 20,
//   },
//   logo: {width: 150, height: 100, marginBottom: 20},
//   title: {fontSize: 18, fontWeight: '600', color: '#333', marginBottom: 20},
//   input: {
//     borderWidth: 1,
//     borderColor: '#ccc',
//     borderRadius: 10,
//     width: '100%',
//     padding: 12,
//     marginBottom: 20,
//   },
//   button: {
//     backgroundColor: '#7338D2',
//     padding: 15,
//     borderRadius: 10,
//     width: '100%',
//     alignItems: 'center',
//   },
//   buttonText: {color: '#fff', fontSize: 16, fontWeight: 'bold'},
//   or: {marginVertical: 10, fontWeight: 'bold'},
//   socialRow: {flexDirection: 'row', justifyContent: 'center', gap: 20},
//   footerText: {marginTop: 15, fontSize: 12, textAlign: 'center', color: 'gray'},
// });

import React from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  Image,
  TextInput,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons'; // for chevrons, mail, google icon placeholder
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

const LoginScreen = () => {
  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        style={{flex: 1}}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <ScrollView contentContainerStyle={styles.container}>
          {/* Purple header */}
          {/* <View style={styles.header}> */}
          {/* replace require path with your logo */}
          {/* <Image
              source={require('../assests/logo2.png')}
              style={styles.logo}
              resizeMode="contain"
            /> */}
          {/* <Text style={styles.subtitle}>Empowering Every Doorstep.</Text> */}
          {/* </View> */}

          <Image
            source={require('../assests/logo2.png')}
            style={styles.logo}
            // resizeMode="contain"
          />

          {/* White card overlapping the purple header */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Services at Your Doorstep."</Text>

            {/* Icon row */}
            <View style={styles.iconRow}>
              <MaterialCommunityIcons name="home-outline" size={36} />
              <MaterialCommunityIcons name="hammer-wrench" size={36} />
              <MaterialCommunityIcons name="cube-outline" size={36} />
              <MaterialCommunityIcons name="handshake-outline" size={36} />
            </View>

            {/* Phone input */}
            <Text style={styles.label}>Phone Number</Text>
            <View style={styles.phoneRow}>
              <View style={styles.countryBox}>
                <Text style={styles.countryCode}>+91</Text>
              </View>
              <TextInput
                placeholder="xxxxxxxxxx"
                keyboardType="phone-pad"
                style={styles.phoneInput}
                placeholderTextColor="#999"
              />
            </View>

            {/* Continue button */}
            <TouchableOpacity style={styles.continueBtn}>
              <Text style={styles.continueText}>Continue</Text>
            </TouchableOpacity>

            {/* OR and social icons */}
            <Text style={styles.orText}>OR</Text>
            <View style={styles.socialRow}>
              {/* Simple Google circle using MaterialCommunityIcons as placeholder. Replace with actual images if needed */}
              <View style={styles.socialBtn}>
                <Icon name="logo-google" size={28} />
              </View>

              <View style={styles.socialBtn}>
                <Icon name="mail-outline" size={24} />
              </View>
            </View>

            <Text style={styles.termsText}>
              By Continuing, You Agree To Our Terms Of Service, Privacy Police.
            </Text>

            {/* bottom purple progress bar */}
            <View style={styles.progressBarWrap}>
              <View style={styles.progressBar} />
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  safe: {flex: 1, backgroundColor: '#6C2DC7'},
  container: {
    backgroundColor: '#6C2DC7',
    paddingBottom: 40,
  },
  header: {
    // alignItems: 'center',
    // paddingTop: 24,
    // paddingBottom: 22,
  },
  logo: {
    width: '100%',
    height: '40%',
    // marginTop: 6,
  },
  subtitle: {
    color: '#fff',
    marginTop: 6,
    fontSize: 13,
  },

  /* white card */
  card: {
    marginTop: -14, // overlap the purple header
    backgroundColor: '#fff',
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
    paddingHorizontal: 24,
    paddingTop: 22,
    paddingBottom: 36,
    minHeight: 800,
  },

  cardTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#333',
    marginBottom: 14,
  },

  /* icon row */
  iconRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 18,
    paddingHorizontal: 6,
    opacity: 0.45, // faded icons like screenshot
  },

  label: {
    fontSize: 14,
    marginBottom: 8,
    color: '#111',
    marginTop: 6,
  },

  phoneRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
  },

  countryBox: {
    width: 64,
    height: 46,
    borderRadius: 10,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#eee',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    elevation: 1,
    shadowColor: '#000',
    shadowOpacity: 0.03,
    shadowRadius: 3,
    shadowOffset: {width: 0, height: 1},
  },
  countryCode: {
    fontWeight: '600',
  },

  phoneInput: {
    flex: 1,
    height: 46,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#eee',
    paddingHorizontal: 12,
    backgroundColor: '#fff',
  },

  continueBtn: {
    marginTop: 8,
    height: 48,
    borderRadius: 10,
    backgroundColor: '#6C2DC7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  continueText: {color: '#fff', fontSize: 16, fontWeight: '600'},

  orText: {
    textAlign: 'center',
    marginVertical: 14,
    color: '#222',
    fontWeight: '500',
  },

  socialRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 20,
  },
  socialBtn: {
    marginHorizontal: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },

  termsText: {
    textAlign: 'center',
    color: '#9b9b9b',
    marginTop: 18,
    fontSize: 12,
    lineHeight: 18,
  },

  progressBarWrap: {
    marginTop: 22,
    alignItems: 'center',
  },
  progressBar: {
    width: 120,
    height: 6,
    borderRadius: 6,
    backgroundColor: '#6C2DC7',
  },
});
