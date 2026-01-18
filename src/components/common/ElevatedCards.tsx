import React from 'react';

import { StyleSheet, Text, View, ScrollView } from 'react-native';

const ElevatedCards = () => {
  return (
    <View style={styles.elevatedCardsContainer}>
      <Text style={styles.headingText}>ElevatedCards</Text>
      <ScrollView horizontal={true} style={styles.cardContainer}>
        <View style={styles.card}>
          <Text>Text 1</Text>
        </View>
        <View style={styles.card}>
          <Text>Text 2</Text>
        </View>
        <View style={styles.card}>
          <Text>Text 3</Text>
        </View>
        <View style={styles.card}>
          <Text>Text 4</Text>
        </View>
        <View style={styles.card}>
          <Text>Text 5</Text>
        </View>
        <View style={styles.card}>
          <Text>Text 6</Text>
        </View>
      </ScrollView>
    </View>
  );
};

export default ElevatedCards;

const styles = StyleSheet.create({
  elevatedCardsContainer: {
    flex: 1,
    margin: 5,
    backgroundColor: '#fff',
    paddingBottom: 20,
  },
  headingText: {
    fontSize: 24,
    fontWeight: 'semibold',
    color: '#000',
  },
  cardContainer: {
    marginTop: 4,
  },
  card: {
    width: 100,
    height: 80,
    backgroundColor: '#909090',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    marginHorizontal: 3,
    elevation: 2,
  },
});
