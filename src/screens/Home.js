import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Image,
  Dimensions,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';

const {width} = Dimensions.get('window');

const Home = () => {
  const navigation = useNavigation();
  const [activeTab, setActiveTab] = useState('Fashion');

  // Sample data for Fashion tab
  const fashionData = {
    hero: {
      title: 'We Make\nYou\nFashionable',
      image:
        'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=200&fit=crop',
    },
    products: [
      {
        id: 1,
        image:
          'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=100&h=100&fit=crop',
      },
      {
        id: 2,
        image:
          'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=100&h=100&fit=crop',
      },
      {
        id: 3,
        image:
          'https://images.unsplash.com/photo-1581803118522-7b72a50f7e9f?w=100&h=100&fit=crop',
      },
      {
        id: 4,
        image:
          'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=100&h=100&fit=crop',
      },
      {
        id: 5,
        image:
          'https://images.unsplash.com/photo-1502716119720-b23a93e5fe1b?w=100&h=100&fit=crop',
      },
    ],
    recentlyAdded: {
      title: "Zara Clothing's",
      description:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod consectetur.',
      image:
        'https://images.unsplash.com/photo-1445205170230-053b83016050?w=300&h=150&fit=crop',
    },
    categories: [
      {
        title: 'Men',
        items: [
          {
            price: 'Buy 3 for 699',
            image:
              'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
          },
          {
            price: 'Buy 3 for 699',
            image:
              'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
          },
          {
            price: 'Buy 3 for 699',
            image:
              'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
          },
          {
            price: 'Buy 3 for 699',
            image:
              'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&h=100&fit=crop',
          },
          {
            price: 'Buy 3 for 699',
            image:
              'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop',
          },
        ],
      },
      {
        title: 'Women',
        items: [
          {
            price: 'Buy 3 for 699',
            image:
              'https://images.unsplash.com/photo-1494790108755-2616c75107ab?w=100&h=100&fit=crop',
          },
          {
            price: 'Buy 2 for 699',
            image:
              'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=100&h=100&fit=crop',
          },
          {
            price: 'Buy 3 for 699',
            image:
              'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop',
          },
          {
            price: 'Buy 2 for 699',
            image:
              'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&h=100&fit=crop',
          },
          {
            price: 'Buy 3 for 699',
            image:
              'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=100&h=100&fit=crop',
          },
        ],
      },
      {
        title: 'Kids',
        items: [
          {
            image:
              'https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?w=100&h=100&fit=crop',
          },
          {
            image:
              'https://images.unsplash.com/photo-1519340333755-56e9c1d8ba4d?w=100&h=100&fit=crop',
          },
          {
            image:
              'https://images.unsplash.com/photo-1518831606365-c834db4886db?w=100&h=100&fit=crop',
          },
          {
            image:
              'https://images.unsplash.com/photo-1590736969955-71cc94901144?w=100&h=100&fit=crop',
          },
        ],
      },
      {
        title: 'Trending',
        items: [
          {
            image:
              'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=100&h=100&fit=crop',
          },
          {
            image:
              'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=100&h=100&fit=crop',
          },
          {
            image:
              'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=100&h=100&fit=crop',
          },
          {
            image:
              'https://images.unsplash.com/photo-1564584217132-2271feaeb3c5?w=100&h=100&fit=crop',
          },
        ],
      },
      {
        title: 'Shoes',
        items: [
          {
            image:
              'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=100&h=100&fit=crop',
          },
          {
            image:
              'https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=100&h=100&fit=crop',
          },
          {
            image:
              'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=100&h=100&fit=crop',
          },
          {
            image:
              'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=100&h=100&fit=crop',
          },
        ],
      },
    ],
    sponsored: {
      title: 'Foods By Mayo',
      description:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod consectetur.',
      subtitle: 'Save Up To 35% On Daily Meal',
      image:
        'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=300&h=150&fit=crop',
    },
  };

  // Sample data for Services tab
  const servicesData = {
    hero: {
      title: 'Fresh,\nClean\nclothes',
      image:
        'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=200&fit=crop',
    },
    mostBooked: [
      {
        id: 1,
        title: 'Chef',
        image:
          'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=100&h=100&fit=crop',
      },
      {
        id: 2,
        title: 'Cleaner',
        image:
          'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=100&h=100&fit=crop',
      },
      {
        id: 3,
        title: 'Laundry',
        image:
          'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=100&h=100&fit=crop',
      },
      {
        id: 4,
        title: 'Gardener',
        image:
          'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=100&h=100&fit=crop',
      },
      {
        id: 5,
        title: 'Electrician',
        image:
          'https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=100&h=100&fit=crop',
      },
    ],
    recentlyAdded: {
      title: "Zara Clothing's",
      description:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod consectetur.',
      image:
        'https://images.unsplash.com/photo-1445205170230-053b83016050?w=300&h=150&fit=crop',
    },
    categories: [
      {
        title: 'Chef',
        items: [
          {
            price: 'Rs 3999 Month',
            image:
              'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=100&h=100&fit=crop',
          },
          {
            price: 'Rs 3999 Month',
            image:
              'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=100&h=100&fit=crop',
          },
          {
            price: 'Rs 3999 Month',
            image:
              'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=100&h=100&fit=crop',
          },
          {
            price: 'Rs 3999 Month',
            image:
              'https://images.unsplash.com/photo-1587301062042-d7acc2b32da8?w=100&h=100&fit=crop',
          },
          {
            price: 'Rs 3999 Month',
            image:
              'https://images.unsplash.com/photo-1543353071-873f17a7a088?w=100&h=100&fit=crop',
          },
        ],
      },
      {
        title: 'Cleaner',
        items: [
          {
            price: 'Rs 5999 Month',
            image:
              'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=100&h=100&fit=crop',
          },
          {
            price: 'Rs 5999 Month',
            image:
              'https://images.unsplash.com/photo-1563453392212-326f5e854473?w=100&h=100&fit=crop',
          },
          {
            price: 'Rs 6999 Month',
            image:
              'https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?w=100&h=100&fit=crop',
          },
          {
            price: 'Rs 5999 Month',
            image:
              'https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?w=100&h=100&fit=crop',
          },
          {
            price: 'Rs 5999 Month',
            image:
              'https://images.unsplash.com/photo-1582735689369-4fe89db7114c?w=100&h=100&fit=crop',
          },
        ],
      },
      {
        title: 'Laundry',
        items: [
          {
            image:
              'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=100&h=100&fit=crop',
          },
          {
            image:
              'https://images.unsplash.com/photo-1567016526105-22da7c13161a?w=100&h=100&fit=crop',
          },
          {
            image:
              'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=100&h=100&fit=crop',
          },
          {
            image:
              'https://images.unsplash.com/photo-1629908629153-e76b5f0e9b3e?w=100&h=100&fit=crop',
          },
        ],
      },
      {
        title: 'Plumber',
        items: [
          {
            image:
              'https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?w=100&h=100&fit=crop',
          },
          {
            image:
              'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=100&h=100&fit=crop',
          },
          {
            image:
              'https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=100&h=100&fit=crop',
          },
          {
            image:
              'https://images.unsplash.com/photo-1609988574621-4d5bc2c3e8bc?w=100&h=100&fit=crop',
          },
        ],
      },
      {
        title: 'Electrician',
        items: [
          {
            image:
              'https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=100&h=100&fit=crop',
          },
          {
            image:
              'https://images.unsplash.com/photo-1615870216519-2f9fa575fa5c?w=100&h=100&fit=crop',
          },
          {
            image:
              'https://images.unsplash.com/photo-1625134333445-7c2a2b05807f?w=100&h=100&fit=crop',
          },
          {
            image:
              'https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?w=100&h=100&fit=crop',
          },
        ],
      },
    ],
    sponsored: {
      title: 'Foods By Mayo',
      description:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod consectetur.',
      subtitle: 'Save Up To 35% On Daily Meal',
      image:
        'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=300&h=150&fit=crop',
    },
  };

  const currentData = activeTab === 'Fashion' ? fashionData : servicesData;
  const backgroundColor = activeTab === 'Fashion' ? '#FF8C00' : '#7B3FF2';

  const renderTabButton = (tab, bgColor) => (
    <TouchableOpacity
      style={[
        styles.tabButton,
        {
          backgroundColor: activeTab === tab ? '#FFFFFF' : 'transparent',
        },
      ]}
      onPress={() => setActiveTab(tab)}>
      <Text
        style={[
          styles.tabText,
          {
            color: activeTab === tab ? bgColor : '#FFFFFF',
            fontWeight: activeTab === tab ? 'bold' : 'normal',
          },
        ]}>
        {tab}
      </Text>
    </TouchableOpacity>
  );

  const renderHeroSection = () => (
    <View style={styles.heroContainer}>
      <View style={styles.heroContent}>
        <Text style={styles.heroTitle}>{currentData.hero.title}</Text>
        <Image
          source={{uri: currentData.hero.image}}
          style={styles.heroImage}
        />
      </View>
    </View>
  );

  const renderProductGrid = () => {
    if (activeTab === 'Fashion') {
      return (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Our Products</Text>
          <View style={styles.productGrid}>
            {currentData.products.map((product, index) => (
              <TouchableOpacity
                key={product.id}
                style={[
                  styles.productItem,
                  index >= 3 ? {marginTop: 10} : null,
                  index === 3 || index === 4 ? {width: (width - 60) / 2} : null,
                ]}>
                <Image
                  source={{uri: product.image}}
                  style={styles.productImage}
                />
              </TouchableOpacity>
            ))}
          </View>
        </View>
      );
    } else {
      return (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Most Booked</Text>
          <View style={styles.productGrid}>
            {currentData.mostBooked.map((service, index) => (
              <TouchableOpacity
                key={service.id}
                style={[
                  styles.productItem,
                  index >= 3 ? {marginTop: 10} : null,
                  index === 3 || index === 4 ? {width: (width - 60) / 2} : null,
                ]}>
                <Image
                  source={{uri: service.image}}
                  style={styles.productImage}
                />
                <Text style={styles.serviceTitle}>{service.title}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      );
    }
  };

  const renderRecentlyAdded = () => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Recently Added</Text>
      <View style={styles.recentlyAddedCard}>
        <Text style={styles.recentlyAddedTitle}>
          {currentData.recentlyAdded.title}
        </Text>
        <Text style={styles.recentlyAddedDesc}>
          {currentData.recentlyAdded.description}
        </Text>
        <Image
          source={{uri: currentData.recentlyAdded.image}}
          style={styles.recentlyAddedImage}
        />
      </View>
    </View>
  );

  const renderCategories = () => (
    <View>
      {currentData.categories.map((category, categoryIndex) => (
        <View key={categoryIndex} style={styles.section}>
          <View style={styles.categoryHeader}>
            <Text style={styles.sectionTitle}>{category.title}</Text>
            <TouchableOpacity
              onPress={() =>
                navigation.navigate('SeeMore', {
                  fromScreen: category.title,
                  color: backgroundColor,
                })
              }>
              <Text style={styles.seeMoreText}>See More →</Text>
            </TouchableOpacity>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.categoryScroll}>
            {category.items.map((item, itemIndex) => (
              <TouchableOpacity key={itemIndex} style={styles.categoryItem}>
                <Image
                  source={{uri: item.image}}
                  style={styles.categoryImage}
                />
                {item.price && (
                  <Text style={styles.priceText}>{item.price}</Text>
                )}
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      ))}
    </View>
  );

  const renderSponsored = () => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Sponsored</Text>
      <TouchableOpacity style={styles.sponsoredCard}>
        <Text style={styles.sponsoredTitle}>{currentData.sponsored.title}</Text>
        <Text style={styles.sponsoredDesc}>
          {currentData.sponsored.description}
        </Text>
        <View style={styles.sponsoredFooter}>
          <Text style={styles.sponsoredSubtitle}>
            {currentData.sponsored.subtitle}
          </Text>
          <Text style={styles.sponsoredArrow}>→</Text>
        </View>
        <Image
          source={{uri: currentData.sponsored.image}}
          style={styles.sponsoredImage}
        />
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={[styles.container, {backgroundColor}]}>
      <StatusBar backgroundColor={backgroundColor} barStyle='dark-content' />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <View style={styles.locationContainer}>
            <View style={styles.locationIcon}>
              <Text style={styles.locationIconText}>📍</Text>
            </View>
            <View>
              <Text style={styles.appName}>Zentroo</Text>
              <Text style={styles.locationText}>
                Service in 20 Mins{'\n'}Jhalwa - Kabir nagar
              </Text>
            </View>
          </View>
          <View style={styles.headerIcons}>
            <TouchableOpacity style={styles.iconButton}>
              <Text style={styles.iconText}>👤</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.iconButton}
              onPress={() => {
                navigation.navigate('NotificationsScreen');
              }}>
              <Text style={styles.iconText}>🔔</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Tabs */}
        <View style={styles.tabContainer}>
          {renderTabButton('Services', '#7B3FF2')}
          {renderTabButton('Fashion', '#FF8C00')}
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search For * Cleaning, Chef, etc..."
            placeholderTextColor="#999"
          />
        </View>
      </View>

      {/* Content */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {renderHeroSection()}
        {renderProductGrid()}
        {renderRecentlyAdded()}
        {renderCategories()}
        {renderSponsored()}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 10,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  locationIconText: {
    fontSize: 20,
  },
  appName: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
  },
  locationText: {
    color: '#FFFFFF',
    fontSize: 12,
    opacity: 0.9,
  },
  headerIcons: {
    flexDirection: 'row',
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 10,
  },
  iconText: {
    fontSize: 20,
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 25,
    padding: 4,
    marginBottom: 20,
  },
  tabButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 20,
    alignItems: 'center',
  },
  tabText: {
    fontSize: 16,
    fontWeight: '600',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 25,
    paddingHorizontal: 15,
    paddingVertical: 12,
    marginBottom: 20,
  },
  searchIcon: {
    fontSize: 18,
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#333',
  },
  content: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
  },
  heroContainer: {
    padding: 20,
  },
  heroContent: {
    flexDirection: 'row',
    backgroundColor: '#F5F5F5',
    borderRadius: 15,
    overflow: 'hidden',
  },
  heroTitle: {
    flex: 1,
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    padding: 20,
  },
  heroImage: {
    width: 150,
    height: 120,
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  productGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  productItem: {
    width: (width - 60) / 3,
    backgroundColor: '#F5F5F5',
    borderRadius: 10,
    overflow: 'hidden',
    alignItems: 'center',
  },
  productImage: {
    width: '100%',
    height: 80,
  },
  serviceTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#333',
    padding: 5,
    textAlign: 'center',
  },
  recentlyAddedCard: {
    backgroundColor: '#F5F5F5',
    borderRadius: 15,
    padding: 15,
    position: 'relative',
    overflow: 'hidden',
  },
  recentlyAddedTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  recentlyAddedDesc: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    marginBottom: 10,
  },
  recentlyAddedImage: {
    position: 'absolute',
    right: 15,
    top: 15,
    width: 80,
    height: 80,
    borderRadius: 10,
  },
  categoryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  seeMoreText: {
    color: '#FF8C00',
    fontSize: 14,
    fontWeight: '600',
  },
  categoryScroll: {
    marginLeft: -5,
  },
  categoryItem: {
    marginLeft: 5,
    marginRight: 10,
    alignItems: 'center',
  },
  categoryImage: {
    width: 80,
    height: 80,
    borderRadius: 10,
    marginBottom: 5,
  },
  priceText: {
    fontSize: 10,
    color: '#666',
    textAlign: 'center',
    width: 80,
  },
  sponsoredCard: {
    backgroundColor: '#2C2C2C',
    borderRadius: 15,
    padding: 15,
    position: 'relative',
    overflow: 'hidden',
  },
  sponsoredTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 5,
  },
  sponsoredDesc: {
    fontSize: 14,
    color: '#CCCCCC',
    lineHeight: 20,
    marginBottom: 10,
  },
  sponsoredFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sponsoredSubtitle: {
    fontSize: 14,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  sponsoredArrow: {
    fontSize: 18,
    color: '#FFFFFF',
  },
  sponsoredImage: {
    position: 'absolute',
    right: 15,
    top: 15,
    width: 80,
    height: 80,
    borderRadius: 10,
  },
  bottomNav: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
  },
  navIcon: {
    fontSize: 24,
    marginBottom: 4,
    color: '#999',
  },
  navText: {
    fontSize: 12,
    color: '#999',
  },
});

export default Home;
