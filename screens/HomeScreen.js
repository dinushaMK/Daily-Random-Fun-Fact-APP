import React, { useEffect, useState, useCallback } from 'react';
import {View, Text, StyleSheet,  TouchableOpacity,  Animated,  Dimensions, ActivityIndicator } from 'react-native';
import { facts } from '../utils/FactsData';
import { storeData, getData } from '../utils/storage';
import FactCard from '../components/FactCard';
import { useTheme, colors, darkShades } from '../utils/ThemeContext';
import { MaterialIcons, FontAwesome } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';

const { width } = Dimensions.get('window');
//home screen
const HomeScreen = () => {
  const [index, setIndex] = useState(0);
  const [favorites, setFavorites] = useState([]);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const { themeColor } = useTheme();
  const fadeAnim = useState(new Animated.Value(0))[0];
  const scaleAnim = useState(new Animated.Value(0.9))[0];
  const pulseAnim = useState(new Animated.Value(1))[0];

  useEffect(() => {
    loadStorage();
  }, []);

  // Add useFocusEffect to reload favorites when screen comes into focus
  useFocusEffect(
    useCallback(() => {
      // Only reload favorites, not the entire loadStorage
      refreshFavorites();
    }, [])
  );

  useEffect(() => {
    if (!loading) {
      // Animate when fact changes or on initial load
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.spring(scaleAnim, {
          toValue: 1,
          friction: 8,
          tension: 40,
          useNativeDriver: true,
        }),
      ]).start();

      // Start the pulse animation
      startPulseAnimation();
    }
  }, [index, loading]);

  const startPulseAnimation = () => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.03,
          duration: 1500,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1500,
          useNativeDriver: true,
        }),
      ])
    ).start();
  };

  const loadStorage = async () => {
    const fav = await getData('favorites') || [];
    const hist = await getData('history') || [];
    setFavorites(fav);
    setHistory(hist);
    
    // Add current fact to history if it's not already there
    const currentFact = facts[index];
    if (!hist.includes(currentFact)) {
      const updatedHistory = [...hist, currentFact];
      setHistory(updatedHistory);
      storeData('history', updatedHistory);
    }
    
    setLoading(false);
  };

  const refreshFavorites = async () => {
    const fav = await getData('favorites') || [];
    setFavorites(fav);
  };

  const handleNext = () => {
    // Reset animations
    fadeAnim.setValue(0);
    scaleAnim.setValue(0.9);
    
    const nextIndex = (index + 1) % facts.length;
    const nextFact = facts[nextIndex];
    
    // Get the most recent history directly from storage before updating
    getData('history').then(currentHistory => {
      currentHistory = currentHistory || [];
      
      // Only add to history if it's not already there
      if (!currentHistory.includes(nextFact)) {
        const newHistory = [...currentHistory, nextFact];
        setHistory(newHistory);
        storeData('history', newHistory);
      } else {
        setHistory(currentHistory);
      }
      
      setIndex(nextIndex);
    });
  };

  const toggleFavorite = () => {
    const currentFact = facts[index];
    let updatedFavorites;
    if (favorites.includes(currentFact)) {
      updatedFavorites = favorites.filter(f => f !== currentFact);
    } else {
      updatedFavorites = [...favorites, currentFact];
    }
    setFavorites(updatedFavorites);
    storeData('favorites', updatedFavorites);
  };

  const isFavorite = favorites.includes(facts[index]);

  if (loading) {
    return (
      <View style={[styles.container, { backgroundColor: colors[themeColor], justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color={darkShades[themeColor]} />
        <Text style={styles.loadingText}>Loading your facts...</Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors[themeColor] }]}>
      <View style={styles.header}>
        <Text style={styles.title}>Daily Facts</Text>
        <Text style={styles.subtitle}>Discover something new today!</Text>
      </View>

      <View style={styles.cardWrapper}>
        <Animated.View 
          style={[
            styles.cardContainer, 
            { 
              opacity: fadeAnim,
              transform: [
                { scale: scaleAnim },
                { scale: pulseAnim }
              ],
            }
          ]}
        >
          <FactCard fact={facts[index]} />
        </Animated.View>
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity 
          style={[styles.favoriteButton, isFavorite ? styles.favoriteActive : {}]} 
          onPress={toggleFavorite}
        >
          <FontAwesome 
            name={isFavorite ? "heart" : "heart-o"} 
            size={24} 
            color={isFavorite ? "#fff" : darkShades[themeColor]} 
          />
          <Text 
            style={[
              styles.buttonText, 
              { color: isFavorite ? "#fff" : darkShades[themeColor] }
            ]}
          >
            {isFavorite ? 'Favorited' : 'Favorite'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.nextButton, { backgroundColor: darkShades[themeColor] }]} 
          onPress={handleNext}
        >
          <Text style={styles.nextButtonText}>Next Fact</Text>
          <MaterialIcons name="navigate-next" size={24} color="#fff" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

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
  cardWrapper: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 10,
  },
  cardContainer: {
    width: '100%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 15,
    elevation: 10,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 30,
    marginBottom: 20,
  },
  favoriteButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ccc',
    backgroundColor: 'transparent',
    minWidth: width * 0.35,
  },
  favoriteActive: {
    backgroundColor: '#e74c3c',
    borderColor: '#e74c3c',
  },
  nextButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    minWidth: width * 0.45,
  },
  buttonText: {
    marginLeft: 8,
    fontSize: 16,
  },
  nextButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    marginRight: 5,
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
  },
});

export default HomeScreen;
