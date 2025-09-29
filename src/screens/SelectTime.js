// import {View, Text} from 'react-native';
// import React from 'react';

// const SelectTime = () => {
//   return (
//     <View>
//       <Text>SelectTime</Text>
//     </View>
//   );
// };

// export default SelectTime;

// SelectTime.js
import React, {useState} from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  Dimensions,
  Platform,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';

const {width} = Dimensions.get('window');

const TIMES = [
  '9:00 AM',
  '9:30 AM',
  '10:00 AM',
  '10:30 AM',
  '11:30 AM',
  '11:30 AM',
  '9:00 PM',
  '9:30 PM',
  '10:00 PM',
];

const DATES = [
  '5',
  '7',
  '11',
  '12',
  '13',
  '14',
  '15',
  '17',
  '18',
  '21',
  '25',
  '29',
];

const SelectTime = ({onBack = () => {}, onPlaceOrder}) => {
  const [selectedTime, setSelectedTime] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);

  const handlePlaceOrder = () => {
    if (!selectedTime || !selectedDate) return;
    if (typeof onPlaceOrder === 'function') {
      onPlaceOrder({time: selectedTime, date: selectedDate});
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      {/* <StatusBar
        barStyle="light-content"
        backgroundColor={styles.header.backgroundColor}
        translucent={false}
      /> */}

      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backWrap}
          onPress={onBack}
          activeOpacity={0.8}>
          <View style={styles.backCircle}>
            <Ionicons name="arrow-back" size={20} color="#111" />
          </View>
          <Text style={styles.backText}>Back</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Select Time Slot</Text>
          <View style={styles.cardUnderline} />
        </View>

        <Text style={styles.sectionTitle}>Available Times</Text>
        <View style={styles.timesWrap}>
          {TIMES.map((t, i) => {
            const selected = selectedTime === t;
            return (
              <TouchableOpacity
                key={`${t}-${i}`}
                activeOpacity={0.8}
                onPress={() => setSelectedTime(t)}
                style={[
                  styles.timeButton,
                  selected ? styles.timeButtonSelected : null,
                ]}>
                <Text
                  style={[
                    styles.timeText,
                    selected ? styles.timeTextSelected : null,
                  ]}>
                  {t}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <Text style={styles.sectionTitle}>Available Date</Text>
        <View style={styles.datesWrap}>
          {DATES.map(d => {
            const selected = selectedDate === d;
            return (
              <TouchableOpacity
                key={d}
                activeOpacity={0.85}
                onPress={() => setSelectedDate(d)}
                style={[
                  styles.datePill,
                  selected ? styles.datePillSelected : null,
                ]}>
                <Text
                  style={[
                    styles.dateText,
                    selected ? styles.dateTextSelected : null,
                  ]}>
                  {d}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <TouchableOpacity
          style={[
            styles.placeButton,
            !(selectedTime && selectedDate) && styles.placeButtonDisabled,
          ]}
          activeOpacity={0.85}
          onPress={handlePlaceOrder}
          disabled={!(selectedTime && selectedDate)}>
          <Text style={styles.placeButtonText}>Place Order</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const PURPLE = '#7a2ccf';
const PURPLE_DARK = '#5d1ea2';
const PALE = '#efe3ff';

const styles = StyleSheet.create({
  safe: {flex: 1, backgroundColor: PURPLE},
  header: {
    backgroundColor: PURPLE,
    paddingHorizontal: 18,
    paddingTop: Platform.OS === 'android' ? 12 : 18,
    paddingBottom: '25%',
  },
  backWrap: {flexDirection: 'row', alignItems: 'center'},
  backCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    // shadow
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOpacity: 0.09,
        shadowRadius: 6,
        shadowOffset: {width: 0, height: 3},
      },
      android: {elevation: 4},
    }),
  },
  backText: {color: '#fff', fontSize: 16, fontWeight: '600'},

  container: {
    flex:1,
    backgroundColor: '#fff',
    paddingTop: 18,
    paddingHorizontal: 18,
    paddingBottom: 36,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    // marginTop: -18, // overlap effect
  },

  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 18,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: '#eee',
    // big rounded box like image
  },
  cardTitle: {
    fontSize: 16,
    textAlign: 'center',
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  cardUnderline: {
    height: 2,
    backgroundColor: '#ddd',
    marginHorizontal: 12,
    marginTop: 4,
  },

  sectionTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
    marginTop: 6,
  },

  timesWrap: {
    flexDirection: 'row',
    justifyContent:'space-around',
    flexWrap: 'wrap',
    marginBottom: 18,
  },
  timeButton: {
    minWidth: (width - 84) / 3, // three columns spacing
    paddingVertical: 10,
    paddingHorizontal: 8,
    borderRadius: 10,
    backgroundColor: PURPLE,
    marginRight: 12,
    marginBottom: 12,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  timeButtonSelected: {
    backgroundColor: PURPLE_DARK,
    shadowColor: PURPLE_DARK,
    shadowOpacity: 0.18,
    shadowRadius: 6,
    ...Platform.select({android: {elevation: 3}}),
  },
  timeText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '600',
  },
  timeTextSelected: {
    color: '#fff',
  },

  datesWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 26,
    justifyContent:'space-around'
  },
  datePill: {
    width: (width - 60) / 4, // 4 columns
    paddingVertical: 10,
    borderRadius: 8,
    backgroundColor: PALE,
    marginRight: 12,
    marginBottom: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  datePillSelected: {
    backgroundColor: '#e5ccff',
    borderWidth: 0,
    shadowColor: PURPLE,
    shadowOpacity: 0.12,
    shadowRadius: 6,
    ...Platform.select({android: {elevation: 2}}),
  },
  dateText: {color: '#5c3b6f', fontWeight: '600'},
  dateTextSelected: {color: PURPLE_DARK},

  placeButton: {
    marginTop: 8,
    backgroundColor: PURPLE,
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeButtonDisabled: {
    opacity: 0.55,
  },
  placeButtonText: {color: '#fff', fontWeight: '700', fontSize: 16},
});

export default SelectTime;
