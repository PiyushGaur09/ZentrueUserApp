// import {View, Text} from 'react-native';
// import React from 'react';

// const NearBy = () => {
//   return (
//     <View>
//       <Text>NearBy</Text>
//     </View>
//   );
// };

// export default NearBy;

// Nearby.js
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  FlatList,
  Image,
  Dimensions,
  Platform,
  StatusBar,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

const {width} = Dimensions.get('window');

const SAMPLE_DATA = Array.from({length: 8}).map((_, i) => ({
  id: String(i + 1),
  title: 'Best in Market',
  desc: 'Lorem ipsum dolor sit amet, consectetur. Lorem ipsum dolor sit amet consectetur.',
  distance: '2.5 KM Away',
  image: `https://picsum.photos/seed/${i + 1}/200/200`,
}));

const Nearby = ({navigation}) => {
  const renderStars = (count = 4) => {
    const stars = [];
    for (let i = 0; i < 5; i++) {
      stars.push(
        <Icon
          key={i}
          name={i < count ? 'star' : 'star-outline'}
          size={14}
          color={i < count ? '#FFC107' : '#DDD'}
          style={{marginRight: 2}}
        />,
      );
    }
    return <View style={styles.starsRow}>{stars}</View>;
  };

  const renderItem = ({item}) => (
    <View style={styles.card}>
      <View style={styles.left}>
        <View style={styles.thumbWrapper}>
          <Image source={{uri: item.image}} style={styles.thumbImage} />
        </View>

        {/* small "Add" badge below the image */}
        <TouchableOpacity style={styles.addBadge} activeOpacity={0.8}>
          <Text style={styles.addBadgeText}>Add</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.right}>
        <View style={styles.rowHeader}>
          <Text style={styles.cardTitle}>{item.title}</Text>
          {/* optional action icon */}
        </View>

        {renderStars(4)}

        <Text numberOfLines={2} style={styles.cardDesc}>
          {item.desc}
        </Text>

        <Text style={styles.distanceText}>{item.distance}</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.headerRow}>
          <TouchableOpacity
            style={styles.backCircle}
            onPress={() => (navigation?.goBack ? navigation.goBack() : null)}
            activeOpacity={0.8}>
            <Icon name="arrow-back" size={20} color="#333" />
          </TouchableOpacity>

          <View style={styles.headerPill}>
            <Text style={styles.headerPillText}>Service Near You</Text>
          </View>

          <View style={{width: 40}} />
        </View>

        {/* Sort buttons */}
        <View style={styles.sortRow}>
          <TouchableOpacity style={styles.sortButton}>
            <Text style={styles.sortButtonText}>Sort By Date</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.sortButton}>
            <Text style={styles.sortButtonText}>Sort By Time</Text>
          </TouchableOpacity>
        </View>

        {/* List */}
        <FlatList
          data={SAMPLE_DATA}
          keyExtractor={item => item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </SafeAreaView>
  );
};

const CARD_MARGIN_H = 16;
const CARD_WIDTH = width - CARD_MARGIN_H * 2;

const styles = StyleSheet.create({
  safe: {flex: 1, backgroundColor: '#fff'},
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingTop: 12,
    paddingBottom: 10,
  },
  backCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#F0F0F0',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: {width: 0, height: 2},
  },
  headerPill: {
    flex: 1,
    marginHorizontal: 12,
    alignSelf: 'center',
    backgroundColor: '#fff',
    borderRadius: 30,
    borderWidth: 1,
    borderColor: '#F0F0F0',
    paddingVertical: 8,
    paddingHorizontal: 8,
    alignItems: 'center',
    justifyContent: 'center',
    // slight shadow
    elevation: 1,
    shadowColor: '#000',
    shadowOpacity: 0.02,
    shadowRadius: 6,
    shadowOffset: {width: 0, height: 2},
  },
  headerPillText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },

  sortRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: CARD_MARGIN_H,
    marginTop: 12,
    marginBottom: 14,
  },
  sortButton: {
    flex: 0.48,
    backgroundColor: '#8337B2',
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    // subtle shadow
    ...Platform.select({
      ios: {
        shadowColor: '#8337B2',
        shadowOpacity: 0.12,
        shadowRadius: 6,
        shadowOffset: {width: 0, height: 3},
      },
      android: {elevation: 3},
    }),
  },
  sortButtonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 14,
  },

  listContent: {
    paddingHorizontal: CARD_MARGIN_H,
    paddingBottom: 24,
  },

  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    marginBottom: 14,
    // card shadow
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOpacity: 0.06,
        shadowRadius: 8,
        shadowOffset: {width: 0, height: 4},
      },
      android: {elevation: 3},
    }),
    borderWidth: 1,
    borderColor: '#F3F3F3',
  },

  left: {
    width: 96,
    alignItems: 'center',
    marginRight: 12,
  },
  thumbWrapper: {
    width: 70,
    height: 70,
    borderRadius: 10,
    backgroundColor: '#fff',
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#F0F0F0',
    justifyContent: 'center',
    alignItems: 'center',
    // inner shadow / elevation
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
  thumbImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },

  addBadge: {
    marginTop: 8,
    backgroundColor: '#fff',
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: '#EEE',
    // tiny shadow
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOpacity: 0.03,
        shadowRadius: 4,
        shadowOffset: {width: 0, height: 2},
      },
      android: {elevation: 1},
    }),
  },
  addBadgeText: {
    color: '#333',
    fontWeight: '600',
    fontSize: 12,
  },

  right: {
    flex: 1,
    justifyContent: 'space-between',
  },
  rowHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#222',
  },
  starsRow: {
    flexDirection: 'row',
    marginTop: 6,
    marginBottom: 6,
  },
  cardDesc: {
    color: '#666',
    fontSize: 13,
    lineHeight: 18,
    marginBottom: 8,
  },
  distanceText: {
    color: '#888',
    fontSize: 12,
    fontWeight: '600',
  },
});

export default Nearby;
