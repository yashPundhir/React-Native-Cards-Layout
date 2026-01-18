import { Image, StyleSheet, Text, View } from 'react-native';

const cardImage = require('../../assets/images/travelImage.jpg');

const FancyCard = () => {
  return (
    <View style={styles.parentContainer}>
      <Text style={styles.headingText}>Trending Places</Text>

      {/* Card */}
      <View style={[styles.card, styles.cardElevated]}>
        <Image source={cardImage} style={styles.cardImage} />
        <View style={styles.cardBody}>
          <Text style={styles.cardTitle}>Kobe Port Tower</Text>
          <Text style={styles.cardLabel}>Kobe, Japan</Text>
          <Text style={styles.cardDescrition}>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Obcaecati
            porro assumenda accusamus et tenetur saepe labore ullam nihil
            voluptate voluptatibus.
          </Text>
          <Text style={styles.cardFooter}>30 mins away</Text>
        </View>
      </View>
    </View>
  );
};

export default FancyCard;

const styles = StyleSheet.create({
  parentContainer: {
    padding: 5,
  },
  headingText: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'semibold',
    paddingBottom: 3,
  },
  card: {
    flex: 1,
    padding: 10,
    borderWidth: 1,
    borderColor: '#707070',
    borderRadius: 8,
    backgroundColor: '#909090',
  },
  cardElevated: {
    elevation: 4, // Android Specific

    // ios Specific
    shadowOffset: {
      width: 2,
      height: 2,
    },
  },
  cardImage: {
    width: 'auto',
    height: 180,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
  },
  cardBody: {
    marginTop: 8,
    paddingHorizontal: 8,
    gap: 4,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: 'semibold',
    textAlign: 'center',
  },
  cardLabel: {
    fontSize: 16,
  },
  cardDescrition: {
    fontSize: 14,
  },
  cardFooter: {
    alignSelf: 'flex-end',
    fontSize: 12,
    backgroundColor: '#000',
    color: '#fff',
    textAlign: 'center',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 30,
  },
});
