// ReviewAndRating.js
import React, {useState} from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
  FlatList,
  Platform,
  StatusBar,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';

const DEFAULT_BG = '#7338D2'; // fallback color similar to Profile.js

const SAMPLE_REVIEWS = [
  {
    id: 'r1',
    name: 'David Brown',
    avatar: 'https://i.pravatar.cc/100?img=12',
    rating: 5,
    score: 4.7,
    text: 'Great Service And High Quality Work',
    time: '2 Days ago',
  },
  {
    id: 'r2',
    name: 'David Brown',
    avatar: 'https://i.pravatar.cc/100?img=11',
    rating: 5,
    score: 4.7,
    text: 'Great Service And High Quality Work',
    time: '2 Days ago',
  },
  {
    id: 'r3',
    name: 'David Brown',
    avatar: 'https://i.pravatar.cc/100?img=10',
    rating: 5,
    score: 4.7,
    text: 'Great Service And High Quality Work',
    time: '2 Days ago',
  },
  {
    id: 'r4',
    name: 'David Brown',
    avatar: 'https://i.pravatar.cc/100?img=9',
    rating: 5,
    score: 4.7,
    text: 'Great Service And High Quality Work',
    time: '2 Days ago',
  },
];

const StarRow = ({count = 5, size = 14}) => {
  const arr = [];
  for (let i = 0; i < 5; i++) {
    const filled = i < count;
    arr.push(
      <Ionicons
        key={i}
        name={filled ? 'star' : 'star-outline'}
        size={size}
        color={filled ? '#f1c40f' : '#ddd'}
        style={{marginRight: 4}}
      />,
    );
  }
  return <View style={{flexDirection: 'row'}}>{arr}</View>;
};

const ReviewCard = ({item}) => {
  return (
    <View style={styles.reviewCard}>
      <View style={{flexDirection: 'row'}}>
        <Image source={{uri: item.avatar}} style={styles.avatar} />
        <View style={{flex: 1, marginLeft: 12}}>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}>
            <Text style={styles.reviewerName}>{item.name}</Text>
            <Text style={styles.scoreText}>({item.score.toFixed(1)})</Text>
          </View>
          <View
            style={{flexDirection: 'row', alignItems: 'center', marginTop: 6}}>
            <StarRow count={item.rating} size={12} />
          </View>
          <Text style={styles.reviewText}>{item.text}</Text>
          <Text style={styles.reviewTime}>{item.time}</Text>
        </View>
      </View>
    </View>
  );
};

const ReviewAndRating = ({navigation, route}) => {
  const bgColor = (route && route.params && route.params.color) || DEFAULT_BG;
  const [selectedRange, setSelectedRange] = useState('Daily');

  const onBack = () => {
    if (navigation && navigation.goBack) navigation.goBack();
  };

  return (
    <SafeAreaView style={[styles.safe, {backgroundColor: bgColor}]}>
      {/* <StatusBar barStyle="light-content" backgroundColor={bgColor} /> */}
      {/* Header (same style as Profile.js) */}
      <View style={styles.headerContainer}>
        <TouchableOpacity
          activeOpacity={0.85}
          style={styles.backCircle}
          onPress={onBack}>
          <Ionicons name="arrow-back" size={22} color="#111" />
        </TouchableOpacity>

        <View style={styles.logoWrap}>
          <Image
            source={require('../assests/logo2.png')} // keep same path used in Profile
            style={styles.logo}
            resizeMode="contain"
          />
        </View>
      </View>

      {/* Content */}
      <View style={styles.content}>
        <ScrollView
          contentContainerStyle={styles.scrollInner}
          showsVerticalScrollIndicator={false}>
          {/* Title card */}
          <View style={styles.titleCard}>
            <Text style={styles.titleCardText}>Reviews & Ratings</Text>
            <View style={styles.titleDivider} />
          </View>

          {/* Summary row: Big rating + tabs */}
          <View style={styles.summaryRow}>
            <View style={styles.bigRatingCard}>
              <Text style={styles.bigRatingNumber}>4.7</Text>
              <StarRow count={5} size={16} />
              <Text style={styles.reviewsCount}>120 Reviews</Text>
            </View>

            <View style={styles.segmentCard}>
              <View style={styles.segmentTabs}>
                {['Daily', 'Weekly', 'Monthly'].map(r => (
                  <TouchableOpacity
                    key={r}
                    onPress={() => setSelectedRange(r)}
                    style={styles.segmentTabButton}>
                    <Text
                      style={[
                        styles.segmentText,
                        selectedRange === r && styles.segmentTextActive,
                      ]}>
                      {r}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
              <View style={styles.segmentUnderline} />
            </View>
          </View>

          {/* Reviews list */}
          <FlatList
            data={SAMPLE_REVIEWS}
            keyExtractor={i => i.id}
            renderItem={({item}) => <ReviewCard item={item} />}
            ItemSeparatorComponent={() => <View style={{height: 12}} />}
            scrollEnabled={false}
            contentContainerStyle={{paddingBottom: 20}}
          />
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  headerContainer: {
    // height controlled by SafeArea + padding
    paddingTop: Platform.OS === 'android' ? 12 : 18,
    paddingBottom: 8,
    paddingHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'flex-start',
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
  logo: {
    width: '50%',
    height: 80,
  },

  content: {
    flex: 1,
    backgroundColor: '#fff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    marginTop: -6,
    paddingTop: 20,
  },
  scrollInner: {
    paddingHorizontal: 18,
    paddingBottom: 36,
  },

  /* Title card */
  titleCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: '#efecec',
    alignItems: 'center',
    marginBottom: 16,
    // subtle shadow
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOpacity: 0.03,
        shadowRadius: 6,
        shadowOffset: {width: 0, height: 3},
      },
      android: {elevation: 1},
    }),
  },
  titleCardText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#333',
  },
  titleDivider: {
    height: 1,
    backgroundColor: '#ddd',
    width: '90%',
    marginTop: 12,
  },

  /* Summary row */
  summaryRow: {
    flexDirection: 'row',
    marginBottom: 18,
  },
  bigRatingCard: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#efecec',
    padding: 12,
    marginRight: 12,
    alignItems: 'flex-start',
  },
  bigRatingNumber: {
    fontSize: 28,
    fontWeight: '800',
    color: '#f1c40f',
    marginBottom: 6,
  },
  reviewsCount: {
    fontSize: 12,
    color: '#777',
    marginTop: 8,
  },
  segmentCard: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#efecec',
    padding: 12,
    justifyContent: 'center',
  },
  segmentTabs: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 6,
  },
  segmentTabButton: {
    paddingVertical: 6,
    paddingHorizontal: 6,
  },
  segmentText: {
    color: '#777',
    fontWeight: '600',
  },
  segmentTextActive: {
    color: '#333',
  },
  segmentUnderline: {
    height: 1,
    backgroundColor: '#ddd',
    marginTop: 10,
  },

  /* Review card */
  reviewCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: '#efecec',
    // shadow
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOpacity: 0.03,
        shadowRadius: 6,
        shadowOffset: {width: 0, height: 3},
      },
      android: {elevation: 1},
    }),
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
  },
  reviewerName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#222',
  },
  scoreText: {
    fontSize: 12,
    color: '#777',
  },
  reviewText: {
    marginTop: 6,
    color: '#666',
    fontSize: 13,
  },
  reviewTime: {
    marginTop: 8,
    fontSize: 12,
    color: '#999',
  },
});

export default ReviewAndRating;
