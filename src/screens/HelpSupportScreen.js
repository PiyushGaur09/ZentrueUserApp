import {useNavigation} from '@react-navigation/native';
import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

const faqs = [
  {
    id: '1',
    question: 'How do I change my password?',
    answer:
      "To change your password, go to your profile settings and select 'Change Password'. Follow the on-screen instructions to create a new password. Ensure your new password meets the security requirements.",
  },
  {
    id: '2',
    question: 'How do I update my profile?',
    answer:
      "Go to your profile page, tap 'Edit Profile', update the fields you want, and save your changes.",
  },
  {
    id: '3',
    question: 'How do I delete my account?',
    answer:
      'Please contact support at support@zentrue.com to permanently delete your account.',
  },
];

const HelpSupportScreen = () => {
  const [expandedId, setExpandedId] = useState('1'); // default expand first FAQ
  const navigation = useNavigation();

  const toggleExpand = id => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => {
            navigation.goBack();
          }}>
          <Icon name="arrow-back" size={24} color="black" />
        </TouchableOpacity>
        <Image
          source={require('../assests/logo.png')} // put your logo file here
          style={styles.logo}
          resizeMode="contain"
        />
        <Text style={styles.subtitle}>Empowering Every Doorstep.</Text>
      </View>

      {/* Contact Us */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Contact Us :</Text>
        <View style={styles.contactCard}>
          <View style={styles.contactItem}>
            <Icon name="mail-outline" size={28} color="black" />
            <Text style={styles.contactText}>info@zenture.gmail.com</Text>
          </View>
          <View style={styles.contactItem}>
            <Icon name="call-outline" size={28} color="black" />
            <Text style={styles.contactText}>+91 2258963214</Text>
          </View>
        </View>
      </View>

      {/* FAQs */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Frequently Asked Questions</Text>

        {faqs.map(faq => (
          <View key={faq.id} style={styles.faqItem}>
            <TouchableOpacity
              style={styles.faqHeader}
              onPress={() => toggleExpand(faq.id)}>
              <Text style={styles.faqQuestion}>{faq.question}</Text>
              <Icon
                name={expandedId === faq.id ? 'chevron-up' : 'chevron-down'}
                size={20}
                color="#000"
              />
            </TouchableOpacity>
            {expandedId === faq.id && (
              <Text style={styles.faqAnswer}>{faq.answer}</Text>
            )}
            <View style={styles.separator} />
          </View>
        ))}
      </View>
    </ScrollView>
  );
};

export default HelpSupportScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    backgroundColor: '#6C2DC7',
    alignItems: 'center',
    paddingTop: 50,
    paddingBottom: 20,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  backButton: {
    position: 'absolute',
    left: 20,
    top: 55,
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 6,
  },
  logo: {
    height: 60,
    width: 120,
    marginBottom: 5,
  },
  subtitle: {
    color: 'white',
    fontSize: 14,
  },
  section: {
    marginTop: 20,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  contactCard: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  contactItem: {
    alignItems: 'center',
  },
  contactText: {
    marginTop: 8,
    fontSize: 13,
    color: '#333',
  },
  faqItem: {
    marginBottom: 10,
  },
  faqHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
  },
  faqQuestion: {
    fontSize: 15,
    fontWeight: '500',
  },
  faqAnswer: {
    fontSize: 13,
    color: '#555',
    marginBottom: 10,
  },
  separator: {
    height: 1,
    backgroundColor: '#eee',
  },
});
