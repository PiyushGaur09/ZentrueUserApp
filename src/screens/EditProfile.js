// import {View, Text} from 'react-native';
// import React from 'react';

// const EditProfile = () => {
//   return (
//     <View>
//       <Text>EditProfile</Text>
//     </View>
//   );
// };

// export default EditProfile;

// EditProfile.js
import React, {useState} from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
  TextInput,
  Platform,
  StatusBar,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import LinearGradient from 'react-native-linear-gradient';

const HEADER_BG = '#7338D2';

const EditProfile = ({navigation}) => {
  const [name, setName] = useState('Harsh');
  const [phone, setPhone] = useState('9635125478');
  const [email, setEmail] = useState('harsh@example.com');

  const onBack = () => {
    if (navigation && navigation.goBack) navigation.goBack();
  };

  const onSave = () => {
    // implement save logic
    console.log('Save', {name, phone, email});
    navigation.goBack && navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar
        barStyle="light-content"
        backgroundColor={HEADER_BG}
        translucent={false}
      />

      {/* Header area (same style as your Profile header) */}
      <View style={[styles.headerContainer, {backgroundColor: HEADER_BG}]}>
        <TouchableOpacity
          activeOpacity={0.8}
          style={styles.backCircle}
          onPress={onBack}>
          <Ionicons name="arrow-back" size={22} color="#111" />
        </TouchableOpacity>

        <View style={styles.logoWrap}>
          <Image
            source={require('../assests/logo2.png')}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>
      </View>

      {/* content */}
      <View style={styles.content}>
        <ScrollView
          contentContainerStyle={styles.scrollInner}
          showsVerticalScrollIndicator={false}>
          <Text style={styles.sectionTitle}>Edit Profile</Text>

          {/* Profile avatar */}
          <View style={styles.avatarRow}>
            <View style={styles.avatarWrap}>
              <Image
                source={require('../assests/logo.png')}
                // replace with your placeholder or user avatar
                style={styles.avatar}
              />
            </View>
            <View style={{flex: 1, marginLeft: 12}}>
              <Text style={styles.label}>Display Name</Text>
              <TextInput
                style={styles.input}
                value={name}
                onChangeText={setName}
                placeholder="Your name"
              />
            </View>
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>Phone</Text>
            <TextInput
              style={styles.input}
              value={phone}
              onChangeText={setPhone}
              keyboardType="phone-pad"
            />
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>Email</Text>
            <TextInput
              style={styles.input}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>

          <TouchableOpacity style={styles.saveButton} onPress={onSave}>
            <LinearGradient
              colors={['#8337B2', '#6b1f9b']}
              start={{x: 0, y: 0}}
              end={{x: 1, y: 0}}
              style={styles.saveGradient}>
              <Text style={styles.saveText}>Save Profile</Text>
            </LinearGradient>
          </TouchableOpacity>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {flex: 1, backgroundColor: HEADER_BG},
  headerContainer: {
    height: 220,
    paddingHorizontal: 20,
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
  logo: {width: '50%', height: 200},
  content: {
    flex: 1,
    backgroundColor: '#fff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingTop: 18,
  },
  scrollInner: {
    paddingHorizontal: 18,
    paddingBottom: 36,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111',
    marginBottom: 18,
  },
  avatarRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
  },
  avatarWrap: {
    width: 84,
    height: 84,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#f2f2f2',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatar: {width: '100%', height: '100%'},
  label: {
    fontSize: 14,
    color: '#555',
    marginBottom: 6,
    fontWeight: '600',
  },
  field: {marginBottom: 16},
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#efe6ef',
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
  },
  saveButton: {
    marginTop: 18,
    borderRadius: 10,
    overflow: 'hidden',
  },
  saveGradient: {
    padding: 14,
    alignItems: 'center',
    borderRadius: 10,
  },
  saveText: {color: '#fff', fontSize: 16, fontWeight: '800'},
});

export default EditProfile;
