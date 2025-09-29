// import React from 'react';
// import {
//   SafeAreaView,
//   View,
//   Text,
//   StyleSheet,
//   TouchableOpacity,
//   Image,
//   FlatList,
//   StatusBar,
//   Platform,
//   Dimensions,
// } from 'react-native';
// import Ionicons from 'react-native-vector-icons/Ionicons';

// const {width} = Dimensions.get('window');
// const DEFAULT_ORANGE = '#ff931f';
// const LIGHT_BG = '#f6f6f8';

// const MOCK_DATA = [
//   {
//     id: '1',
//     title: 'Best in Market',
//     description:
//       'Lorem ipsum dolor sit amet, consectetur. Lorem ipsum dolor sit',
//     delivered: 'Delivered By Friday',
//     image: 'https://picsum.photos/seed/p1/200/200',
//     rating: 4,
//   },
//   {
//     id: '2',
//     title: 'Best in Market',
//     description:
//       'Lorem ipsum dolor sit amet, consectetur. Lorem ipsum dolor sit',
//     delivered: 'Delivered By Friday',
//     image: 'https://picsum.photos/seed/p2/200/200',
//     rating: 4,
//   },
//   {
//     id: '3',
//     title: 'Best in Market',
//     description:
//       'Lorem ipsum dolor sit amet, consectetur. Lorem ipsum dolor sit',
//     delivered: 'Delivered By Friday',
//     image: 'https://picsum.photos/seed/p3/200/200',
//     rating: 4,
//   },
//   {
//     id: '4',
//     title: 'Best in Market',
//     description:
//       'Lorem ipsum dolor sit amet, consectetur. Lorem ipsum dolor sit',
//     delivered: 'Delivered By Friday',
//     image: 'https://picsum.photos/seed/p4/200/200',
//     rating: 4,
//   },
//   {
//     id: '5',
//     title: 'Best in Market',
//     description:
//       'Lorem ipsum dolor sit amet, consectetur. Lorem ipsum dolor sit',
//     delivered: 'Delivered By Friday',
//     image: 'https://picsum.photos/seed/p5/200/200',
//     rating: 4,
//   },
//   {
//     id: '6',
//     title: 'Best in Market',
//     description:
//       'Lorem ipsum dolor sit amet, consectetur. Lorem ipsum dolor sit',
//     delivered: 'Delivered By Friday',
//     image: 'https://picsum.photos/seed/p6/200/200',
//     rating: 4,
//   },
// ];

// const StarRow = ({rating = 0}) => {
//   const stars = [];
//   for (let i = 1; i <= 5; i++) {
//     const filled = i <= rating;
//     stars.push(
//       <Ionicons
//         key={`${i}`}
//         name={filled ? 'star' : 'star-outline'}
//         size={14}
//         color={filled ? '#f1c40f' : '#cfcfcf'}
//         style={{marginRight: 4}}
//       />,
//     );
//   }
//   return (
//     <View style={{flexDirection: 'row', alignItems: 'center'}}>{stars}</View>
//   );
// };

// const ProductCard = ({item, onAdd, primaryColor}) => {
//   return (
//     <View style={styles.card}>
//       <Image source={{uri: item.image}} style={styles.cardImage} />

//       <View style={styles.cardBody}>
//         <Text style={styles.cardTitle}>{item.title}</Text>

//         <View style={styles.ratingRow}>
//           <StarRow rating={item.rating} />
//           <Text style={styles.ratingText} />
//         </View>

//         <Text numberOfLines={2} style={styles.cardDesc}>
//           {item.description}
//         </Text>

//         <View style={styles.cardFooter}>
//           <Text style={styles.deliverText}>{item.delivered}</Text>

//           <TouchableOpacity
//             style={[styles.addButton, {backgroundColor: primaryColor}]}
//             onPress={() => onAdd?.(item)}>
//             <Text style={styles.addButtonText}>Add</Text>
//           </TouchableOpacity>
//         </View>
//       </View>
//     </View>
//   );
// };

// const SeeMore = ({navigation, route}) => {
//   const onBack = () => {
//     if (navigation?.goBack) navigation.goBack();
//   };

//   const primaryColor =
//     (route && route.params && route.params.color) || DEFAULT_ORANGE;

//   const handleAdd = item => {
//     console.log('Add pressed for', item.id);
//   };

//   return (
//     <SafeAreaView style={styles.safe}>
//       <StatusBar
//         barStyle="dark-content"
//         backgroundColor={LIGHT_BG}
//         translucent={false}
//       />

//       {/* Header */}
//       <View style={styles.headerRow}>
//         <TouchableOpacity onPress={onBack} style={styles.backCircle}>
//           <Ionicons name="arrow-back" size={20} color="#111" />
//         </TouchableOpacity>

//         <View style={styles.centerPill}>
//           <Text style={styles.centerPillText}>
//             {route?.params?.title
//               ? String(route.params.title)
//               : 'Our Collections'}
//           </Text>
//         </View>

//         <View style={{width: 46}} />
//       </View>

//       {/* Buttons */}
//       <View style={styles.buttonsRow}>
//         <TouchableOpacity
//           style={[styles.orangeBtn, {backgroundColor: primaryColor}]}>
//           <Text style={styles.orangeBtnText}>Short By Price</Text>
//         </TouchableOpacity>

//         <TouchableOpacity
//           style={[styles.orangeBtn, {backgroundColor: primaryColor}]}>
//           <Text style={styles.orangeBtnText}>Trendy Wear</Text>
//         </TouchableOpacity>
//       </View>

//       {/* List */}
//       <FlatList
//         data={MOCK_DATA}
//         keyExtractor={i => i.id}
//         contentContainerStyle={styles.listContent}
//         showsVerticalScrollIndicator={false}
//         renderItem={({item}) => (
//           <ProductCard
//             item={item}
//             onAdd={handleAdd}
//             primaryColor={primaryColor}
//           />
//         )}
//         ItemSeparatorComponent={() => <View style={{height: 12}} />}
//       />
//     </SafeAreaView>
//   );
// };

// const styles = StyleSheet.create({
//   safe: {
//     flex: 1,
//     backgroundColor: LIGHT_BG,
//   },

//   headerRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     paddingHorizontal: 14,
//     paddingTop: Platform.OS === 'android' ? 14 : 18,
//     paddingBottom: 10,
//     backgroundColor: LIGHT_BG,
//   },

//   backCircle: {
//     width: 46,
//     height: 46,
//     borderRadius: 23,
//     backgroundColor: '#fff',
//     justifyContent: 'center',
//     alignItems: 'center',
//     ...Platform.select({
//       ios: {
//         shadowColor: '#000',
//         shadowOpacity: 0.08,
//         shadowRadius: 6,
//         shadowOffset: {width: 0, height: 4},
//       },
//       android: {elevation: 3},
//     }),
//   },

//   centerPill: {
//     flex: 1,
//     marginHorizontal: 12,
//     backgroundColor: '#fff',
//     borderRadius: 28,
//     height: 46,
//     justifyContent: 'center',
//     alignItems: 'center',
//     borderWidth: 1,
//     borderColor: '#efecec',
//     ...Platform.select({
//       ios: {
//         shadowColor: '#000',
//         shadowOpacity: 0.03,
//         shadowRadius: 6,
//         shadowOffset: {width: 0, height: 3},
//       },
//       android: {elevation: 1},
//     }),
//   },

//   centerPillText: {fontSize: 16, color: '#333', fontWeight: '600'},

//   buttonsRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     paddingHorizontal: 18,
//     paddingTop: 18,
//     paddingBottom: 12,
//   },

//   orangeBtn: {
//     paddingVertical: 12,
//     paddingHorizontal: 18,
//     borderRadius: 12,
//     minWidth: (width - 56) / 2,
//     alignItems: 'center',
//     ...Platform.select({
//       ios: {
//         shadowColor: '#000',
//         shadowOpacity: 0.12,
//         shadowRadius: 6,
//         shadowOffset: {width: 0, height: 4},
//       },
//       android: {elevation: 2},
//     }),
//   },

//   orangeBtnText: {
//     color: '#fff',
//     fontWeight: '700',
//     fontSize: 14,
//   },

//   listContent: {
//     paddingHorizontal: 18,
//     paddingTop: 6,
//     paddingBottom: 30,
//   },

//   card: {
//     flexDirection: 'row',
//     backgroundColor: '#fff',
//     borderRadius: 12,
//     padding: 12,
//     borderWidth: 1,
//     borderColor: '#eee',
//     alignItems: 'center',
//     ...Platform.select({
//       ios: {
//         shadowColor: '#000',
//         shadowOpacity: 0.04,
//         shadowRadius: 8,
//         shadowOffset: {width: 0, height: 4},
//       },
//       android: {elevation: 2},
//     }),
//   },

//   cardImage: {
//     width: 84,
//     height: 84,
//     borderRadius: 10,
//     marginRight: 12,
//   },

//   cardBody: {
//     flex: 1,
//     justifyContent: 'space-between',
//   },

//   cardTitle: {
//     fontSize: 16,
//     fontWeight: '700',
//     color: '#222',
//     marginBottom: 6,
//   },

//   ratingRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginBottom: 6,
//   },

//   ratingText: {
//     marginLeft: 8,
//     color: '#777',
//     fontSize: 12,
//   },

//   cardDesc: {
//     color: '#6b6b6b',
//     fontSize: 13,
//     marginBottom: 8,
//   },

//   cardFooter: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//   },

//   deliverText: {
//     color: '#777',
//     fontSize: 12,
//   },

//   addButton: {
//     paddingVertical: 6,
//     paddingHorizontal: 14,
//     borderRadius: 10,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },

//   addButtonText: {
//     color: '#fff',
//     fontWeight: '700',
//     fontSize: 13,
//   },
// });

// export default SeeMore;

import React from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  FlatList,
  StatusBar,
  Platform,
  Dimensions,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';

const {width} = Dimensions.get('window');
const DEFAULT_ORANGE = '#ff931f';
const LIGHT_BG = '#f6f6f8';

const MOCK_DATA = [
  {
    id: '1',
    title: 'Best in Market',
    description:
      'Lorem ipsum dolor sit amet, consectetur. Lorem ipsum dolor sit',
    delivered: 'Delivered By Friday',
    image: 'https://picsum.photos/seed/p1/200/200',
    rating: 4,
  },
  {
    id: '2',
    title: 'Best in Market',
    description:
      'Lorem ipsum dolor sit amet, consectetur. Lorem ipsum dolor sit',
    delivered: 'Delivered By Friday',
    image: 'https://picsum.photos/seed/p2/200/200',
    rating: 4,
  },
  {
    id: '3',
    title: 'Best in Market',
    description:
      'Lorem ipsum dolor sit amet, consectetur. Lorem ipsum dolor sit',
    delivered: 'Delivered By Friday',
    image: 'https://picsum.photos/seed/p3/200/200',
    rating: 4,
  },
  {
    id: '4',
    title: 'Best in Market',
    description:
      'Lorem ipsum dolor sit amet, consectetur. Lorem ipsum dolor sit',
    delivered: 'Delivered By Friday',
    image: 'https://picsum.photos/seed/p4/200/200',
    rating: 4,
  },
  {
    id: '5',
    title: 'Best in Market',
    description:
      'Lorem ipsum dolor sit amet, consectetur. Lorem ipsum dolor sit',
    delivered: 'Delivered By Friday',
    image: 'https://picsum.photos/seed/p5/200/200',
    rating: 4,
  },
  {
    id: '6',
    title: 'Best in Market',
    description:
      'Lorem ipsum dolor sit amet, consectetur. Lorem ipsum dolor sit',
    delivered: 'Delivered By Friday',
    image: 'https://picsum.photos/seed/p6/200/200',
    rating: 4,
  },
];

const StarRow = ({rating = 0}) => {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    const filled = i <= rating;
    stars.push(
      <Ionicons
        key={`${i}`}
        name={filled ? 'star' : 'star-outline'}
        size={14}
        color={filled ? '#f1c40f' : '#cfcfcf'}
        style={{marginRight: 4}}
      />,
    );
  }
  return (
    <View style={{flexDirection: 'row', alignItems: 'center'}}>{stars}</View>
  );
};

const ProductCard = ({item, onAdd, primaryColor}) => {
  return (
    <View style={styles.card}>
      <Image source={{uri: item.image}} style={styles.cardImage} />

      <View style={styles.cardBody}>
        <Text style={styles.cardTitle}>{item.title}</Text>

        <View style={styles.ratingRow}>
          <StarRow rating={item.rating} />
          <Text style={styles.ratingText} />
        </View>

        <Text numberOfLines={2} style={styles.cardDesc}>
          {item.description}
        </Text>

        <View style={styles.cardFooter}>
          <Text style={styles.deliverText}>{item.delivered}</Text>

          <TouchableOpacity
            style={[styles.addButton, {backgroundColor: primaryColor}]}
            onPress={() => onAdd?.(item)}>
            <Text style={styles.addButtonText}>Add</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const SeeMore = ({navigation, route}) => {
  const onBack = () => {
    if (navigation?.goBack) navigation.goBack();
  };

  const primaryColor =
    (route && route.params && route.params.color) || DEFAULT_ORANGE;

  const handleAdd = item => {
    console.log('Add pressed for', item.id);
  };

  const title = route?.params?.title
    ? String(route.params.title)
    : 'Our Collections';

  const renderItem = ({item}) => (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={() =>
        navigation.navigate('ProductDetail', {
          backgroundColor: primaryColor,
          product: item,
        })
      }>
      <ProductCard item={item} onAdd={handleAdd} primaryColor={primaryColor} />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={LIGHT_BG}
        translucent={false}
      />

      {/* Header */}
      <View style={styles.headerRow}>
        <TouchableOpacity onPress={onBack} style={styles.backCircle}>
          <Ionicons name="arrow-back" size={20} color="#111" />
        </TouchableOpacity>

        <View style={styles.centerPill}>
          <Text style={styles.centerPillText}>{title}</Text>
        </View>

        <View style={{width: 46}} />
      </View>

      {/* Buttons */}
      <View style={styles.buttonsRow}>
        <TouchableOpacity
          style={[styles.orangeBtn, {backgroundColor: primaryColor}]}>
          <Text style={styles.orangeBtnText}>Short By Price</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.orangeBtn, {backgroundColor: primaryColor}]}>
          <Text style={styles.orangeBtnText}>Trendy Wear</Text>
        </TouchableOpacity>
      </View>

      {/* List */}
      <FlatList
        data={MOCK_DATA}
        keyExtractor={i => i.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        renderItem={renderItem}
        ItemSeparatorComponent={() => <View style={{height: 12}} />}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: LIGHT_BG,
  },

  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingTop: Platform.OS === 'android' ? 14 : 18,
    paddingBottom: 10,
    backgroundColor: LIGHT_BG,
  },

  backCircle: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOpacity: 0.08,
        shadowRadius: 6,
        shadowOffset: {width: 0, height: 4},
      },
      android: {elevation: 3},
    }),
  },

  centerPill: {
    flex: 1,
    marginHorizontal: 12,
    backgroundColor: '#fff',
    borderRadius: 28,
    height: 46,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#efecec',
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

  centerPillText: {fontSize: 16, color: '#333', fontWeight: '600'},

  buttonsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    paddingTop: 18,
    paddingBottom: 12,
  },

  orangeBtn: {
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 12,
    minWidth: (width - 56) / 2,
    alignItems: 'center',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOpacity: 0.12,
        shadowRadius: 6,
        shadowOffset: {width: 0, height: 4},
      },
      android: {elevation: 2},
    }),
  },

  orangeBtnText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 14,
  },

  listContent: {
    paddingHorizontal: 18,
    paddingTop: 6,
    paddingBottom: 30,
  },

  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: '#eee',
    alignItems: 'center',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOpacity: 0.04,
        shadowRadius: 8,
        shadowOffset: {width: 0, height: 4},
      },
      android: {elevation: 2},
    }),
  },

  cardImage: {
    width: 84,
    height: 84,
    borderRadius: 10,
    marginRight: 12,
  },

  cardBody: {
    flex: 1,
    justifyContent: 'space-between',
  },

  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#222',
    marginBottom: 6,
  },

  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },

  ratingText: {
    marginLeft: 8,
    color: '#777',
    fontSize: 12,
  },

  cardDesc: {
    color: '#6b6b6b',
    fontSize: 13,
    marginBottom: 8,
  },

  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  deliverText: {
    color: '#777',
    fontSize: 12,
  },

  addButton: {
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },

  addButtonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 13,
  },
});

export default SeeMore;
