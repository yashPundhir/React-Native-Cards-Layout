import React from 'react';

import { StyleSheet, Text, View } from 'react-native';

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
        <View style={[styles.card, styles.grayCard]}>
          <Text>🥲</Text>
        </View>
      </View>
    </View>
  );
};

export default FlatCards;

const styles = StyleSheet.create({
  flatCardsContainer: {
    margin: 5,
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
    flex: 1, // using this will make individual card to expand such that all the cards be in the screen, don't go off the screen even though the width of the card is hard coded
    justifyContent: 'center',
    alignItems: 'center',
    height: 80,
    width: 300,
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
  grayCard: {
    backgroundColor: '#707070',
  },
});
