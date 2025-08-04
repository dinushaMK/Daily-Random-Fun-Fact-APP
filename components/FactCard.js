import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import { useTheme, darkShades } from '../utils/ThemeContext';

const { width } = Dimensions.get('window');

const FactCard = ({ fact }) => {
    const { themeColor } = useTheme();
    
    return (
        <View style={[styles.cardContainer, { borderColor: darkShades[themeColor] }]}>
            <View style={[styles.cardHeader, { backgroundColor: darkShades[themeColor] }]}>
                <FontAwesome name="lightbulb-o" size={22} color="#fff" />
                <Text style={styles.headerText}>Did You Know?</Text>
            </View>
            <View style={styles.card}>
                <Text style={styles.quoteStart}>"</Text>
                <Text style={styles.text}>{fact}</Text>
                <Text style={styles.quoteEnd}>"</Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    cardContainer: {
        width: '100%',
        borderRadius: 40,
        borderWidth: 1,
        overflow: 'hidden',
        marginVertical: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 20,
        elevation: 5,
        backgroundColor: '#ffffff',
    },
    cardHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 15,
        justifyContent: 'center',
    },
    headerText: {
        color: '#ffffff',
        fontSize: 18,
        fontWeight: 'bold',
        marginLeft: 10,
    },
    card: {
        padding: 25,
        backgroundColor: '#ffffff',
        position: 'relative',
        borderRadius: 40,
    },
    text: {
        fontSize: 20,
        lineHeight: 28,
        textAlign: 'center',
        fontWeight: '500',
        color: '#333',
        marginVertical: 15,
    },
    quoteStart: {
        position: 'absolute',
        top: 5,
        left: 10,
        fontSize: 50,
        color: '#ddd',
        fontFamily: 'serif',
    },
    quoteEnd: {
        position: 'absolute',
        bottom: 5,
        right: 10,
        fontSize: 50,
        color: '#ddd',
        fontFamily: 'serif',
    }
});

export default FactCard;
