import { StyleSheet, Text, View } from 'react-native';
import React from 'react';

const FlatCards = () => {
  return (
    <View style={styles.flatCardsContainer}>
      <Text style={styles.headingText}>FlatCards</Text>
      <View style={styles.container}>
        <View style={[styles.card, styles.redCard]}>
          <Text>😊</Text>
        </View>
        <View style={[styles.card, styles.greenCard]}>
          <Text>😎</Text>
        </View>
        <View style={[styles.card, styles.blueCard]}>
          <Text>😴</Text>
        </View>
        <View style={[styles.card, styles.greenCard]}>
          <Text>🥲</Text>
        </View>
      </View>
    </View>
  );
};

export default FlatCards;

const styles = StyleSheet.create({
  flatCardsContainer: {
    marginLeft: 5,
  },
  headingText: {
    fontSize: 24,
    fontWeight: 'semibold',
    color: '#ffffff',
  },
  container: {
    flex: 1,
    paddingHorizontal: 2,
    marginTop: 3,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  card: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    height: 80,
    width: 100,
    borderRadius: 8,
  },
  redCard: {
    backgroundColor: '#ef4444',
  },
  greenCard: {
    backgroundColor: '#22c55e',
  },
  blueCard: {
    backgroundColor: '#3b82f6',
  },
});
