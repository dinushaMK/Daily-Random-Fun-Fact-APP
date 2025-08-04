import React, { useState, useEffect } from 'react';
import {  View,  Text, TextInput, StyleSheet,  Alert,  TouchableOpacity, Keyboard } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { isValidName } from '../utils/validateName';
import { useTheme, colors, darkShades } from '../utils/ThemeContext';

const WelcomeScreen = ({ setIsFirstLaunch }) => {
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [isValid, setIsValid] = useState(false);
  const { themeColor } = useTheme();

  useEffect(() => {
    validateInput(name);
  }, [name]);

  const validateInput = (text) => {
    // Clear error when input is empty
    if (text.length === 0) {
      setError('');
      setIsValid(false);
      return;
    }
    
    // Check if input contains only letters
    if (!/^[A-Za-z]+$/.test(text)) {
      setError('Please use only letters (A-Z, a-z).');
      setIsValid(false);
      return;
    }
    
    // Check length
    if (text.length > 20) {
      setError('Name must be 20 characters or less.');
      setIsValid(false);
      return;
    }
    
    // Valid input
    setError('');
    setIsValid(true);
  };

  const handleNameChange = (text) => {
    setName(text);
  };

  const handleSubmit = async () => {
    if (!isValid) {
      // Show appropriate error message
      let message = error || 'Please enter a valid name (letters only, max 20 characters).';
      Alert.alert('Invalid Name', message);
      return;
    }
    
    try {
      await AsyncStorage.setItem('userName', name);
      setIsFirstLaunch(false);
    } catch (e) {
      Alert.alert('Error', 'There was a problem saving your name. Please try again.');
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: colors[themeColor] }]}>
      <View style={styles.contentContainer}>
        <Text style={styles.title}>Welcome to Daily Facts!</Text>
        <Text style={styles.subtitle}>What's your name?</Text>
        
        <TextInput
          placeholder="Enter your name"
          style={[
            styles.input, 
            { borderColor: error ? '#e74c3c' : (isValid ? '#2ecc71' : '#ddd') }
          ]}
          value={name}
          onChangeText={handleNameChange}
          autoCapitalize="words"
          autoCorrect={false}
          maxLength={20}
        />
        {/* error text */}
        {error ? (
          <Text style={styles.errorText}>{error}</Text>
        ) : (
          name.length > 0 && isValid && (
            <Text style={styles.validText}>Looks good!</Text>
          )
        )}
        
        <Text style={styles.helpText}>
          Your name should contain only letters and be 20 characters or less.
        </Text>
        
        <TouchableOpacity 
          style={[
            styles.button, 
            { 
              backgroundColor: isValid ? darkShades[themeColor] : '#ccc',
              opacity: isValid ? 1 : 0.7
            }
          ]} 
          onPress={handleSubmit}
          disabled={!isValid}
        >
          {/* continue button */}
          <Text style={styles.buttonText}>Continue</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center', 
    padding: 20 
  },
  contentContainer: {
    width: '100%',
    maxWidth: 400,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 16,
    padding: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  title: { 
    fontSize: 28, 
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10 
  },
  subtitle: {
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 25,
    opacity: 0.7
  },
  input: { 
    borderWidth: 2, 
    padding: 12, 
    width: '100%', 
    marginBottom: 10, 
    borderRadius: 8,
    fontSize: 18,
    backgroundColor: '#fff'
  },
  errorText: {
    color: '#e74c3c',
    fontSize: 14,
    marginBottom: 10
  },
  validText: {
    color: '#2ecc71',
    fontSize: 14,
    marginBottom: 10
  },
  helpText: {
    fontSize: 14,
    opacity: 0.7,
    marginBottom: 25,
    textAlign: 'center'
  },
  button: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    width: '100%',
    alignItems: 'center'
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold'
  }
});

export default WelcomeScreen;
