import React, { useEffect, useState, useCallback } from 'react';
import { View, Text,  FlatList,  StyleSheet,  ActivityIndicator,  TouchableOpacity,Alert,Animated
} from 'react-native';
import { getData, storeData, removeData } from '../utils/storage';
import FactCard from '../components/FactCard';
import { useTheme, colors, darkShades } from '../utils/ThemeContext';
import { MaterialIcons, Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
//history screen
const HistoryScreen = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const { themeColor } = useTheme();
  const fadeAnim = useState(new Animated.Value(0))[0];

  // Load history 
  useFocusEffect(
    useCallback(() => {
      loadHistory();
    }, [])
  );

  useEffect(() => {
    if (!loading) {
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }).start();
    }
  }, [loading]);

  const loadHistory = async () => {
    try {
      const hist = await getData('history') || [];

      // Remove duplicates by converting to Set and back to Array
      const uniqueHistory = [...new Set(hist)];

      setHistory(uniqueHistory);
      setLoading(false);
    } catch (error) {
      console.error('Error loading history:', error);
      setLoading(false);
    }
  };

  const clearHistory = () => {
    Alert.alert(
      "Clear History",
      "Are you sure you want to clear all your history? This action cannot be undone.",
      [
        {
          text: "Cancel",
          style: "cancel"
        },
        { 
          text: "Clear", 
          onPress: async () => {
            try {
              // First update local state for immediate UI feedback
              setHistory([]);
              
              // Then clear AsyncStorage
              await storeData('history', []);
              
              console.log('History cleared successfully');
            } catch (error) {
              console.error('Failed to clear history:', error);
              // Attempt to reload history if clearing failed
              loadHistory();
              Alert.alert('Error', 'Failed to clear history. Please try again.');
            }
          },
          style: "destructive"
        }
      ]
    );
  };
//render empty list
  const renderEmptyList = () => (
    <View style={styles.emptyContainer}>
      <MaterialIcons name="history" size={60} color={darkShades[themeColor]} />
      <Text style={styles.emptyTitle}>No History Yet</Text>
      <Text style={styles.emptyText}>
        Facts you view will appear here so you can revisit them later.
      </Text>
    </View>
  );

  const renderItem = ({ item }) => {
    return (
      <Animated.View 
        style={[
          styles.itemContainer,
          { opacity: fadeAnim }
        ]}
      >
        <FactCard fact={item} />
      </Animated.View>
    );
  };

  if (loading) {
    return (
      <View style={[styles.container, { backgroundColor: colors[themeColor], justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color={darkShades[themeColor]} />
        <Text style={styles.loadingText}>Loading your history...</Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors[themeColor] }]}>
      <View style={styles.headerContainer}>
        <View style={styles.header}>
          <Text style={styles.title}>Your History</Text>
          <Text style={styles.subtitle}>Facts you've discovered</Text>
        </View>
        
        {history.length > 0 && (
          <TouchableOpacity
            style={[styles.clearButton, { backgroundColor: darkShades[themeColor] }]}
            onPress={clearHistory}
            activeOpacity={0.7}
          >
            <Ionicons name="trash-outline" size={20} color="#fff" />
            <Text style={styles.clearButtonText}>Clear</Text>
          </TouchableOpacity>
        )}
      </View>

      <FlatList
        data={history.slice().reverse()}
        keyExtractor={(item, index) => index.toString()}
        renderItem={renderItem}
        ListEmptyComponent={renderEmptyList}
        contentContainerStyle={history.length === 0 ? { flex: 1, justifyContent: 'center' } : { paddingBottom: 20 }}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};
//styles for history screen
const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    padding: 20,
  },
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    marginTop: 10,
  },
  header: {
    flex: 1,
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
  clearButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    marginLeft: 10,
  },
  clearButtonText: {
    color: '#fff',
    marginLeft: 5,
    fontWeight: '500',
  },
  itemContainer: {
    marginBottom: 15,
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
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
  }
});

export default HistoryScreen;
