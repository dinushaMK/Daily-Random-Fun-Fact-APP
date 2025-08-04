import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, Linking, TouchableOpacity, Alert } from 'react-native';
import { useTheme, colors, darkShades } from '../utils/ThemeContext';
import { FontAwesome, Ionicons, MaterialIcons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AboutScreen = ({ navigation }) => {
  const { themeColor } = useTheme();

  const openLink = (url) => {
    Linking.openURL(url);
  };

  const handleLogout = () => {
    Alert.alert(
      "Logout",
      "Are you sure you want to logout? You'll need to enter your name again.",
      [
        {
          text: "Cancel",
          style: "cancel"
        },
        {
          text: "Logout",
          onPress: async () => {
            try {
              // Remove the userName from AsyncStorage
              await AsyncStorage.removeItem('userName');
              
              // Set the force reload flag to notify App.js
              await AsyncStorage.setItem('_forceReload', Date.now().toString());
              
              // Reset the navigation stack
              navigation.reset({
                index: 0,
                routes: [{ name: 'Home' }],
              });
              
              // Show confirmation to user
              Alert.alert(
                "Logged Out",
                "You have been logged out successfully. The app will restart next time you open it.",
                [{ text: "OK" }]
              );
              
            } catch (error) {
              console.error('Logout error:', error);
              Alert.alert('Error', 'Failed to logout. Please try again.');
            }
          },
          style: "destructive"
        }
      ]
    );
  };

  return (
    <ScrollView 
      style={[styles.container, { backgroundColor: colors[themeColor] }]}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <Text style={styles.title}>About Random Daily Facts App</Text>
        
      </View>

      <View style={styles.infoCard}>
        <View style={styles.appInfo}>
          <View style={[styles.iconContainer, { backgroundColor: darkShades[themeColor] }]}>
            <MaterialIcons name="lightbulb" size={30} color="#fff" />
          </View>
          <View style={styles.appDetails}>
            <Text style={styles.appName}>Daily Facts</Text>
          
          </View>
        </View>
        
        <Text style={styles.description}>
          This app provides interesting facts to expand your knowledge.Learn something new every day.this app 
          provide various feactures.
        </Text>
      </View>
         {/* features */}
      <View style={styles.featuresContainer}>
        <Text style={styles.sectionTitle}>Features</Text>
        
        <View style={styles.featureItem}>
          <View style={[styles.featureIcon, { backgroundColor: darkShades[themeColor] }]}>
            <MaterialIcons name="lightbulb" size={22} color="#fff" />
          </View>
          <View style={styles.featureContent}>
            <Text style={styles.featureTitle}>Daily Facts</Text>
            <Text style={styles.featureDescription}>Discover a new interesting fact every day</Text>
          </View>
        </View>
        
        <View style={styles.featureItem}>
          <View style={[styles.featureIcon, { backgroundColor: darkShades[themeColor] }]}>
            <MaterialIcons name="favorite" size={22} color="#fff" />
          </View>
          <View style={styles.featureContent}>
            <Text style={styles.featureTitle}>Save Favorites</Text>
            <Text style={styles.featureDescription}>Keep track of facts you want to remember</Text>
          </View>
        </View>
        
        <View style={styles.featureItem}>
          <View style={[styles.featureIcon, { backgroundColor: darkShades[themeColor] }]}>
            <MaterialIcons name="notifications" size={22} color="#fff" />
          </View>
          <View style={styles.featureContent}>
            <Text style={styles.featureTitle}>Daily Notifications</Text>
            <Text style={styles.featureDescription}>Get alerted when new facts are available</Text>
          </View>
        </View>
        
        <View style={styles.featureItem}>
          <View style={[styles.featureIcon, { backgroundColor: darkShades[themeColor] }]}>
            <MaterialIcons name="color-lens" size={22} color="#fff" />
          </View>
          <View style={styles.featureContent}>
            <Text style={styles.featureTitle}>Personalization</Text>
            <Text style={styles.featureDescription}>Customize the app with your preferred theme</Text>
          </View>
        </View>
      </View>
         {/* contact card- email */}
      <View style={styles.contactSection}>
        <Text style={styles.sectionTitle}>Contact</Text>
        <TouchableOpacity 
          style={[styles.contactButton, { backgroundColor: darkShades[themeColor] }]}
          onPress={() => openLink('mailto:DMKUSJ@gmail.com')}
        >
          <MaterialIcons name="mail" size={20} color="#fff" />
          <Text style={styles.contactButtonText}>DMKUSJ@gmail.com</Text>
        </TouchableOpacity>
      </View>
       {/* logout button */}
      <View style={styles.logoutSection}>
        <TouchableOpacity 
          style={[styles.logoutButton, { backgroundColor: '#e74c3c' }]}
          onPress={handleLogout}
        >
          <MaterialIcons name="logout" size={20} color="#fff" />
          <Text style={styles.logoutButtonText}>Logout</Text>
        </TouchableOpacity>
      </View>

      
    </ScrollView>
  );
};

{/* styles */}
const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    padding: 20,
  },
  header: {
    marginBottom: 20,
    marginTop: 10,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    opacity: 0.7,
  },
  infoCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    borderRadius: 12,
    padding: 20,
    marginBottom: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 2,
  },
  appInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  iconContainer: {
    width: 60,
    height: 60,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  appDetails: {
    marginLeft: 15,
  },
  appName: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  version: {
    fontSize: 14,
    opacity: 0.7,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    color: '#333',
  },
  featuresContainer: {
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    borderRadius: 8,
    padding: 15,
  },
  featureIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  featureContent: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  featureDescription: {
    fontSize: 14,
    opacity: 0.7,
  },
  contactSection: {
    marginBottom: 25,
  },
  contactButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 15,
    borderRadius: 8,
  },
  contactButtonText: {
    color: '#fff',
    fontSize: 16,
    marginLeft: 10,
  },
  logoutSection: {
    marginBottom: 30,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 15,
    borderRadius: 8,
  },
  logoutButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 10,
  },
  copyright: {
    textAlign: 'center',
    fontSize: 12,
    opacity: 0.5,
    marginBottom: 20,
  },
});

export default AboutScreen;
