import React, { useEffect, useState, useCallback } from 'react';
import {  View,  Text,  FlatList, StyleSheet, TouchableOpacity,  ActivityIndicator,Animated} from 'react-native';
import { getData, storeData } from '../utils/storage';
import FactCard from '../components/FactCard';
import { useTheme, colors, darkShades } from '../utils/ThemeContext';
import { MaterialIcons, FontAwesome } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';

//favorites screen
const FavoritesScreen = () => {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const { themeColor } = useTheme();
  const fadeAnim = useState(new Animated.Value(0))[0];

  useEffect(() => {
    loadFavorites();
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadFavorites();
    }, [])
  );
//fade animation
  useEffect(() => {
    if (!loading) {
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }).start();
    }
  }, [loading]);
//load favorites
  const loadFavorites = async () => {
    const favs = await getData('favorites') || [];
    setFavorites(favs);
    setLoading(false);
  };
//remove favorit
  const removeFavorite = (factToRemove) => {
    const updated = favorites.filter(fact => fact !== factToRemove);
    setFavorites(updated);
    storeData('favorites', updated);
    setFavorites([...updated]);
  };

  const renderEmptyList = () => (
    <View style={styles.emptyContainer}>
      <FontAwesome name="heart-o" size={60} color={darkShades[themeColor]} />
      <Text style={styles.emptyTitle}>No Favorites Yet</Text>
      <Text style={styles.emptyText}>
        Tap the heart icon on any fact to add it to your favorites.
      </Text>
    </View>
  );

  const renderItem = ({ item }) => {
    return (
      <Animated.View style={[styles.itemContainer, { opacity: fadeAnim }]}>
        <FactCard fact={item} />
        <TouchableOpacity 
          style={[styles.removeButton, { backgroundColor: darkShades[themeColor] }]}
          onPress={() => removeFavorite(item)}
        >
          <FontAwesome name="trash-o" size={18} color="#fff" />
          <Text style={styles.removeButtonText}>Remove from Favorites</Text>
        </TouchableOpacity>
      </Animated.View>
    );
  };

  if (loading) {
    return (
      <View style={[styles.container, { backgroundColor: colors[themeColor], justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color={darkShades[themeColor]} />
        <Text style={styles.loadingText}>Loading your favorites...</Text>
      </View>
    );
  }
//get favorites
  return (
    <View style={[styles.container, { backgroundColor: colors[themeColor] }]}>
      <View style={styles.header}>
        <Text style={styles.title}>Your Favorites</Text>
        <Text style={styles.subtitle}>{favorites.length} facts saved</Text>
      </View>

      <FlatList
        data={favorites}
        extraData={favorites.length}
        keyExtractor={(item, index) => `favorite-${index}-${item.substring(0, 10)}`}
        renderItem={renderItem}
        ListEmptyComponent={renderEmptyList}
        contentContainerStyle={favorites.length === 0 ? { flex: 1, justifyContent: 'center' } : { paddingBottom: 20 }}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};
//styles for favorites screen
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
  itemContainer: {
    marginBottom: 20,
  },
  removeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    borderRadius: 8,
    marginTop: 8,
  },
  removeButtonText: {
    color: 'white',
    marginLeft: 8,
    fontSize: 14,
    fontWeight: '500',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  emptyTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 10,
  },
  emptyText: {
    fontSize: 16,
    textAlign: 'center',
    opacity: 0.7,
    lineHeight: 22,
    maxWidth: '80%',
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
  }
});

export default FavoritesScreen;
