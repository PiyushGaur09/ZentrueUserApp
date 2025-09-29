import React from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
  Platform,
  StatusBar,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import LinearGradient from 'react-native-linear-gradient';

const HEADER_BG = '#7338D2';

const Booking = ({navigation}) => {
  const onBack = () => {
    if (navigation && navigation.goBack) navigation.goBack();
  };

  const onCheckAddress = () => {
    console.log('check address');
  };

  const onPayNow = () => {
    console.log('pay now');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar
        barStyle='dark-content'
        backgroundColor={HEADER_BG}
        translucent={false}
      />

      {/* Header */}
      <View style={[styles.header, {backgroundColor: HEADER_BG}]}>
        <TouchableOpacity
          style={styles.backCircle}
          onPress={onBack}
          activeOpacity={0.85}>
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

      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}>
        {/* Service Card */}
        <View style={styles.serviceCard}>
          <Image
            source={require('../assests/logo.png')}
            style={styles.serviceImage}
            resizeMode="cover"
          />
          <View style={{flex: 1, paddingLeft: 12}}>
            <Text style={styles.serviceTitle}>Book Your Appointment Now</Text>
            <View style={styles.starRow}>
              <Ionicons name="star" size={16} color="#f1c40f" />
              <Ionicons name="star" size={16} color="#f1c40f" />
              <Ionicons name="star" size={16} color="#f1c40f" />
              <Ionicons name="star" size={16} color="#f1c40f" />
              <Ionicons name="star-outline" size={16} color="#f1c40f" />
              <Text style={styles.smallGrey}>( 4.7 )</Text>
            </View>
            <Text style={styles.smallGrey}>Starts At Rs999 Per Visit</Text>
            <Text style={[styles.smallGrey, {marginTop: 6}]}>
              Inclusive of all taxes
            </Text>
            <Text style={[styles.linkText, {marginTop: 8}]}>View Details</Text>
          </View>
        </View>

        {/* Add Address */}
        <View style={{marginTop: 18}}>
          <Text style={styles.sectionTitle}>Add Address</Text>
          <View style={styles.addressRow}>
            <TouchableOpacity
              style={styles.addressInput}
              onPress={onCheckAddress}>
              <Text style={{color: '#fff'}}>Add Address</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.addressCheck}
              onPress={onCheckAddress}>
              <Text style={{color: HEADER_BG, fontWeight: '700'}}>CHECK</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Price Details Card */}
        <View style={styles.priceCard}>
          <Text style={styles.priceHeading}>Price Details</Text>
          <View style={styles.divider} />

          <View style={styles.priceRow}>
            <Text>Price</Text>
            <Text>1099</Text>
          </View>
          <View style={styles.priceRow}>
            <Text>Discount</Text>
            <Text>100</Text>
          </View>
          <View style={styles.priceRow}>
            <Text>Visit Charges</Text>
            <Text style={{color: '#ff931f'}}>Already Included</Text>
          </View>

          <View style={[styles.divider, {marginTop: 12}]} />
          <View style={styles.totalRow}>
            <Text style={{fontWeight: '700'}}>Total Amount</Text>
            <Text style={{fontWeight: '700'}}>Rs 999</Text>
          </View>

          <TouchableOpacity style={styles.offerButton}>
            <Text style={styles.offerText}>
              You Will Save Rs 100 On This Booking
            </Text>
          </TouchableOpacity>
        </View>

        {/* Pay Now */}
        <TouchableOpacity style={styles.payNowWrap} onPress={onPayNow}>
          <LinearGradient
            colors={[HEADER_BG, '#6b1f9b']}
            start={{x: 0, y: 0}}
            end={{x: 1, y: 0}}
            style={styles.payNowBtn}>
            <Text style={styles.payNowText}>Pay Now</Text>
          </LinearGradient>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {flex: 1, backgroundColor: '#7338D2'},
  header: {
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
  logo: {width: 100, height: 200},

  container: {
    paddingHorizontal: 18,
    paddingTop: 18,
    paddingBottom: 40,
    backgroundColor: '#fff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    marginTop: -36,
  },

  serviceCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: '#efe6ef',
    alignItems: 'center',
    marginTop: 6,
  },
  serviceImage: {
    width: 96,
    height: 96,
    borderRadius: 8,
  },
  serviceTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 8,
  },
  starRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  smallGrey: {color: '#777', fontSize: 12, marginLeft: 8},
  linkText: {color: '#ff931f', fontWeight: '700'},

  sectionTitle: {fontSize: 16, fontWeight: '700', marginBottom: 10},

  addressRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  addressInput: {
    flex: 1,
    backgroundColor: '#8b5de7',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 12,
    marginRight: 10,
    alignItems: 'center',
  },
  addressCheck: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: '#fff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#efe6ef',
    justifyContent: 'center',
    alignItems: 'center',
  },

  priceCard: {
    marginTop: 18,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: '#efe6ef',
  },
  priceHeading: {fontWeight: '700', marginBottom: 8, color: '#444'},
  divider: {height: 1, backgroundColor: '#eee', marginVertical: 8},

  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },

  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 6,
  },

  offerButton: {
    marginTop: 12,
    backgroundColor: '#ff931f',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  offerText: {color: '#fff', fontWeight: '700'},

  payNowWrap: {
    marginTop: 20,
    borderRadius: 12,
    overflow: 'hidden',
  },
  payNowBtn: {
    paddingVertical: 16,
    alignItems: 'center',
    borderRadius: 12,
  },
  payNowText: {color: '#fff', fontWeight: '800', fontSize: 16},
});

export default Booking;
