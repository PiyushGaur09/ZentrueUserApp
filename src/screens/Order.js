// import {View, Text} from 'react-native';
// import React from 'react';

// const Order = () => {
//   return (
//     <View>
//       <Text>Order</Text>
//     </View>
//   );
// };

// export default Order;

// components/Order.js
import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  FlatList,
  SafeAreaView,
  Dimensions,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {useNavigation} from '@react-navigation/native';

const {width} = Dimensions.get('window');
const PURPLE = '#8337B2';

const sampleOrders = [
  {
    id: '1',
    title: 'Took On Jan 5',
    desc: 'Lorem ipsum dolor sit ametador consectetuer. Lorem ipsum dolor sit',
    img: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=100&q=60',
    rating: 4.7,
  },
  {
    id: '2',
    title: 'Took On Jan 5',
    desc: 'Lorem ipsum dolor sit ametador consectetuer. Lorem ipsum dolor sit',
    img: 'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=100&q=60',
    rating: 4.7,
  },
  {
    id: '3',
    title: 'Took On Jan 5',
    desc: 'Lorem ipsum dolor sit ametador consectetuer. Lorem ipsum dolor sit',
    img: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=100&q=60',
    rating: 4.7,
  },
  {
    id: '4',
    title: 'Took On Jan 5',
    desc: 'Lorem ipsum dolor sit ametador consectetuer. Lorem ipsum dolor sit',
    img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=100&q=60',
    rating: 4.7,
  },
  {
    id: '5',
    title: 'Took On Jan 5',
    desc: 'Lorem ipsum dolor sit ametador consectetuer. Lorem ipsum dolor sit',
    img: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=100&q=60',
    rating: 4.7,
  },
];

const StarRow = ({rating}) => {
  // show full stars for int part (up to 5), rest empty
  const intPart = Math.floor(rating);
  const stars = [];
  for (let i = 0; i < 5; i += 1) {
    stars.push(
      <Icon
        key={i}
        name={i < intPart ? 'star' : 'star-border'}
        size={14}
        color="#d3d3d3"
        style={{marginRight: 2}}
      />,
    );
  }
  return (
    <View style={{flexDirection: 'row', alignItems: 'center'}}>
      {stars}
      <Text style={styles.ratingValue}>({rating.toFixed(1)})</Text>
    </View>
  );
};

const OrderCard = ({item, onRepeat, onRate}) => {
  return (
    <View style={styles.card}>
      <View style={styles.cardLeft}>
        <Image source={{uri: item.img}} style={styles.cardImage} />
      </View>

      <View style={styles.cardRight}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>{item.title}</Text>
        </View>

        <Text numberOfLines={2} style={styles.cardDesc}>
          {item.desc}
        </Text>

        <View style={styles.cardFooterRow}>
          <View>
            <StarRow rating={item.rating} />
            <TouchableOpacity onPress={onRate} activeOpacity={0.7}>
              <Text style={styles.rateNow}>Rate Now</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={styles.repeatButton}
            onPress={() => onRepeat(item)}>
            <Text style={styles.repeatButtonText}>Repeat Order</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const Order = () => {
  const navigation = useNavigation();
  const [sortBy, setSortBy] = useState('date'); // 'date' | 'time'
  const [orders] = useState(sampleOrders);

  const onBack = () => {
    if (navigation && navigation.goBack) navigation.goBack();
  };

  const handleRepeat = item => {
    // implement repeat order action
    // for now just alert
    alert(`Repeat order: ${item.id}`);
  };

  const handleRate = () => {
    // open rating modal or navigate
    alert('Open rating UI');
  };

  const renderItem = ({item}) => (
    <OrderCard item={item} onRepeat={handleRepeat} onRate={handleRate} />
  );

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.headerRow}>
          <TouchableOpacity
            style={styles.circleBack}
            onPress={onBack}
            accessibilityLabel="Back">
            <Icon name="arrow-back" size={22} color={PURPLE} />
          </TouchableOpacity>

          <View style={styles.pillTitle}>
            <Text style={styles.pillTitleText}>My Orders</Text>
          </View>

          {/* keep spacing right side */}
          <View style={{width: 44}} />
        </View>

        {/* Sort Buttons */}
        <View style={styles.sortRow}>
          <TouchableOpacity
            style={[styles.sortBtn, sortBy === 'date' && styles.sortBtnActive]}
            onPress={() => setSortBy('date')}>
            <Text
              style={[
                styles.sortBtnText,
                sortBy === 'date' && styles.sortBtnTextActive,
              ]}>
              Sort By Date
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.sortBtn, sortBy === 'time' && styles.sortBtnActive]}
            onPress={() => setSortBy('time')}>
            <Text
              style={[
                styles.sortBtnText,
                sortBy === 'time' && styles.sortBtnTextActive,
              ]}>
              Sort By Time
            </Text>
          </TouchableOpacity>
        </View>

        {/* Orders list */}
        <FlatList
          data={orders}
          keyExtractor={i => i.id}
          renderItem={renderItem}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {flex: 1, backgroundColor: '#fff'},
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  circleBack: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#f0f0f0',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 6,
  },
  pillTitle: {
    flex: 1,
    marginHorizontal: 10,
    alignSelf: 'center',
    maxWidth: width - 150,
    backgroundColor: '#fff',
    borderRadius: 26,
    paddingVertical: 12,
    paddingHorizontal: 16,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 6,
    borderWidth: 1,
    borderColor: '#f0f0f0',
  },
  pillTitleText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  sortRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 6,
    marginBottom: 12,
  },
  sortBtn: {
    flex: 1,
    marginHorizontal: 6,
    backgroundColor: '#f3eafa',
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 0,
  },
  sortBtnActive: {
    backgroundColor: PURPLE,
  },
  sortBtnText: {
    color: PURPLE,
    fontWeight: '600',
  },
  sortBtnTextActive: {
    color: '#fff',
  },
  listContent: {
    paddingBottom: 30,
    paddingTop: 8,
  },

  /* Card */
  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    marginBottom: 14,
    alignItems: 'flex-start',
    // shadow
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 6},
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#f0f0f0',
  },
  cardLeft: {
    width: 80,
    height: 80,
    marginRight: 12,
  },
  cardImage: {
    width: 80,
    height: 80,
    borderRadius: 10,
    resizeMode: 'cover',
  },
  cardRight: {
    flex: 1,
    justifyContent: 'space-between',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#222',
    marginBottom: 6,
  },
  cardDesc: {
    color: '#6b6b6b',
    fontSize: 13,
    lineHeight: 18,
  },
  cardFooterRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
  },
  rateNow: {
    color: '#6b6b6b',
    fontSize: 12,
    marginTop: 4,
  },
  repeatButton: {
    backgroundColor: PURPLE,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 12,
    alignSelf: 'flex-end',
  },
  repeatButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 13,
  },
  ratingValue: {
    marginLeft: 6,
    color: '#999',
    fontSize: 12,
  },
});

export default Order;
