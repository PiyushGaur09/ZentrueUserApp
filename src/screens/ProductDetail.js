import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
  SafeAreaView,
  StatusBar,
  Dimensions,
  Platform,
  Alert,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';

const {width} = Dimensions.get('window');

const DEFAULT_BG = '#ff931f'; // fallback header color

const ProductDetail = ({route, navigation}) => {
  const bgColor = route?.params?.backgroundColor ?? DEFAULT_BG;

  // sample images (replace with real product images)
  const gallery = [
    'https://images.unsplash.com/photo-1570842150250-3d8c9119fb95?w=800&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1593032465172-39b7b89b8bdb?w=800&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1520975681918-7be7ad9d0c8b?w=800&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1520975911092-3b0f4f4f3f1f?w=800&q=80&auto=format&fit=crop',
  ];

  const availableColors = [
    '#000000',
    '#FFFFFF',
    '#8b8b8b',
    '#c21807',
    '#06aef5',
  ]; // black, white, grey, red, blue
  const availableSizes = ['S', 'M', 'L', 'XL', 'XXL'];

  const [mainImageIndex, setMainImageIndex] = useState(0);
  const [selectedColorIndex, setSelectedColorIndex] = useState(0);
  const [selectedSizeIndex, setSelectedSizeIndex] = useState(1);

  // Example rating values (in real app, come from product data)
  const avgRating = 4.7;
  const totalReviews = 120;

  const onBack = () => {
    if (navigation && navigation.goBack) navigation.goBack();
  };

  const handleBuyNow = () => {
    Alert.alert('Buy Now', 'Proceed to checkout (placeholder)');
  };

  const handleAddToBag = () => {
    Alert.alert('Add To Bag', 'Added to bag (placeholder)');
  };

  const openReviews = () => {
    // Navigate to ReviewAndRating screen; pass header color so that header matches
    navigation.navigate('ReviewAndRating', {color: bgColor});
  };

  const renderStars = (rating, size = 14) => {
    const stars = [];
    const rounded = Math.round(rating);
    for (let i = 1; i <= 5; i++) {
      const filled = i <= rounded;
      stars.push(
        <Ionicons
          key={i}
          name={filled ? 'star' : 'star-outline'}
          size={size}
          color={filled ? '#f1c40f' : '#d6d6d6'}
          style={{marginRight: 4}}
        />,
      );
    }
    return (
      <View style={{flexDirection: 'row', alignItems: 'center'}}>{stars}</View>
    );
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor={bgColor} />
      {/* Header / top colored area */}
      <View style={[styles.topArea, {backgroundColor: bgColor}]}>
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={onBack}
          style={styles.backCircle}>
          <Ionicons name="arrow-back" size={22} color="#111" />
        </TouchableOpacity>

        {/* small "Back" label next to circle */}
        <View style={styles.backLabelWrap}>
          <Text style={styles.backLabel}>Back</Text>
        </View>
      </View>

      {/* Content */}
      <ScrollView
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}>
        {/* White card-like area overlapping header */}
        <View style={styles.card}>
          {/* Gallery row */}
          <View style={styles.galleryRow}>
            {/* Left small thumbnails */}
            <View style={styles.thumbCol}>
              {gallery.slice(0, 3).map((uri, i) => (
                <TouchableOpacity
                  key={i}
                  activeOpacity={0.85}
                  style={[
                    styles.thumbWrap,
                    mainImageIndex === i && styles.thumbActiveWrap,
                  ]}
                  onPress={() => setMainImageIndex(i)}>
                  <Image source={{uri}} style={styles.thumbImage} />
                </TouchableOpacity>
              ))}
            </View>

            {/* Main image */}
            <View style={styles.mainImageWrap}>
              <Image
                source={{uri: gallery[mainImageIndex]}}
                style={styles.mainImage}
                resizeMode="cover"
              />
            </View>
          </View>

          {/* Price and details */}
          <View style={styles.details}>
            <View style={styles.priceRow}>
              <Text style={styles.mrpLabel}>MRP</Text>
              <Text style={styles.price}>
                {'\u20B9'}
                <Text style={styles.priceValue}>499</Text>
              </Text>
            </View>
            <Text style={styles.inclusiveText}>Inclusive of all taxes</Text>
          </View>

          {/* Color selector */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Select Color</Text>
            <View style={styles.colorsRow}>
              {availableColors.map((c, idx) => {
                const selected = idx === selectedColorIndex;
                const isWhite = c.toLowerCase() === '#ffffff';
                return (
                  <TouchableOpacity
                    key={c + idx}
                    activeOpacity={0.85}
                    onPress={() => setSelectedColorIndex(idx)}
                    style={[
                      styles.colorCircleWrap,
                      selected && styles.colorCircleSelected,
                    ]}>
                    <View
                      style={[
                        styles.colorCircle,
                        {backgroundColor: c},
                        isWhite && styles.whiteCircleBorder,
                      ]}
                    />
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          {/* Size selector */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Select Size</Text>
            <View style={styles.sizesRow}>
              {availableSizes.map((s, idx) => {
                const selected = idx === selectedSizeIndex;
                return (
                  <TouchableOpacity
                    key={s}
                    activeOpacity={0.85}
                    onPress={() => setSelectedSizeIndex(idx)}
                    style={[
                      styles.sizeCircle,
                      selected && styles.sizeCircleSelected,
                    ]}>
                    <Text
                      style={[
                        styles.sizeText,
                        selected && styles.sizeTextSelected,
                      ]}>
                      {s}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          {/* NEW: Rating quick-check card (tappable) */}
          <TouchableOpacity
            style={styles.ratingCard}
            activeOpacity={0.9}
            onPress={openReviews}>
            <View style={styles.ratingLeft}>
              <Text style={styles.bigRating}>{avgRating.toFixed(1)}</Text>
              <View style={{marginTop: 6}}>{renderStars(avgRating, 16)}</View>
              <Text style={styles.reviewsCount}>{totalReviews} Reviews</Text>
            </View>

            <View style={styles.ratingRight}>
              <Text style={styles.viewReviewsText}>View Reviews</Text>
              <Ionicons name="chevron-forward" size={20} color="#666" />
            </View>
          </TouchableOpacity>

          {/* Buttons */}
          <View style={styles.buttonRow}>
            <TouchableOpacity
              style={[styles.buyNowBtn, {backgroundColor: bgColor}]}
              activeOpacity={0.9}
              onPress={() => {
                navigation.navigate('Booking');
              }}>
              <Text style={styles.buyNowText}>Buy Now</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.addBagBtn}
              activeOpacity={0.9}
              onPress={handleAddToBag}>
              <Text style={styles.addBagText}>Add To Bag</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {flex: 1, backgroundColor: '#fff'},

  topArea: {
    height: '20%',
    paddingHorizontal: 18,
    paddingTop: Platform.OS === 'android' ? 12 : 18,
  },

  backCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOpacity: 0.12,
        shadowRadius: 6,
        shadowOffset: {width: 0, height: 4},
      },
      android: {elevation: 4},
    }),
  },

  backLabelWrap: {
    position: 'absolute',
    left: 86,
    top: Platform.OS === 'android' ? 24 : 26,
  },

  backLabel: {
    color: '#fff',
    fontSize: 16,
  },

  contentContainer: {
    paddingHorizontal: 18,
    paddingBottom: 40,
  },

  card: {
    marginTop: 20,
    backgroundColor: '#fff',
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
    padding: 18,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOpacity: 0.06,
        shadowRadius: 10,
        shadowOffset: {width: 0, height: 8},
      },
      android: {elevation: 2},
    }),
  },

  galleryRow: {
    flexDirection: 'row',
    alignItems: 'stretch',
    marginBottom: 18,
  },

  thumbCol: {
    width: 80,
    justifyContent: 'space-between',
  },

  thumbWrap: {
    width: 62,
    height: 62,
    borderRadius: 8,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#eee',
    backgroundColor: '#fafafa',
  },

  thumbActiveWrap: {
    borderColor: '#ddd',
    shadowColor: '#000',
    ...Platform.select({
      ios: {
        shadowOpacity: 0.06,
        shadowRadius: 6,
        shadowOffset: {width: 0, height: 4},
      },
      android: {elevation: 2},
    }),
  },

  thumbImage: {
    width: '100%',
    height: '100%',
  },

  mainImageWrap: {
    flex: 1,
    marginLeft: 12,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#f7f7f7',
    alignItems: 'center',
    justifyContent: 'center',
  },

  mainImage: {
    width: '100%',
    height: width * 0.6,
  },

  details: {
    marginTop: 8,
  },

  priceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
  },

  mrpLabel: {
    fontSize: 14,
    color: '#222',
    fontWeight: '600',
  },

  price: {
    fontSize: 16,
    color: '#222',
    fontWeight: '700',
  },

  priceValue: {
    fontSize: 22,
    color: '#222',
    fontWeight: '900',
  },

  inclusiveText: {
    color: '#8a8a8a',
    fontSize: 12,
    marginTop: 6,
  },

  section: {
    marginTop: 18,
  },

  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#222',
    marginBottom: 12,
  },

  colorsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  colorCircleWrap: {
    marginRight: 12,
    borderRadius: 24,
    padding: 4,
  },

  colorCircleSelected: {
    borderWidth: 2,
    borderColor: '#222',
    borderRadius: 30,
  },

  colorCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.04)',
  },

  whiteCircleBorder: {
    borderColor: '#ddd',
  },

  sizesRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
  },

  sizeCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#ddd',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    marginBottom: 12,
  },

  sizeCircleSelected: {
    borderColor: '#222',
    backgroundColor: '#fff',
    shadowColor: '#000',
    ...Platform.select({
      ios: {
        shadowOpacity: 0.06,
        shadowRadius: 6,
        shadowOffset: {width: 0, height: 4},
      },
      android: {elevation: 2},
    }),
  },

  sizeText: {
    color: '#333',
    fontWeight: '600',
  },

  sizeTextSelected: {
    color: '#111',
  },

  /* NEW: rating card styles */
  ratingCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 14,
    marginTop: 18,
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
  ratingLeft: {
    flex: 1,
  },
  bigRating: {
    fontSize: 26,
    fontWeight: '800',
    color: '#f1c40f',
  },
  reviewsCount: {
    marginTop: 8,
    fontSize: 12,
    color: '#777',
  },
  ratingRight: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 12,
  },
  viewReviewsText: {
    marginRight: 8,
    color: '#666',
    fontWeight: '600',
  },

  buttonRow: {
    flexDirection: 'row',
    marginTop: 18,
    justifyContent: 'space-between',
  },

  buyNowBtn: {
    flex: 1,
    marginRight: 10,
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },

  buyNowText: {
    color: '#fff',
    fontWeight: '800',
    fontSize: 16,
  },

  addBagBtn: {
    flex: 1,
    marginLeft: 10,
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#b01016', // deep red
  },

  addBagText: {
    color: '#fff',
    fontWeight: '800',
    fontSize: 16,
  },
});

export default ProductDetail;
