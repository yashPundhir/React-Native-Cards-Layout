import {
  StyleSheet,
  Text,
  View,
  Linking,
  Image,
  TouchableOpacity,
} from 'react-native';

const blogImage = require('../../assets/images/blogImage.jpeg');

const ActionCard = () => {
  function openWebsite(websiteUrl: string) {
    Linking.openURL(websiteUrl)
      .then(() => console.log('website opened successfully'))
      .catch(() => console.log('Error while opening website'));
  }

  return (
    <View style={styles.parentContainer}>
      <Text style={styles.headingText}>Blog Cards</Text>

      {/* Card */}
      <View style={[styles.card, styles.cardElevation]}>
        <View style={styles.cardHeadingWrapper}>
          <Text style={styles.cardHeading}>What's new in JavaScript</Text>
        </View>
        <Image
          source={{
            uri: 'https://images.pexels.com/photos/18148936/pexels-photo-18148936.jpeg',
          }}
          style={styles.cardImage}
        />
        <View style={styles.cardBody}>
          <Text numberOfLines={2} style={styles.blogContent}>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Provident
            consectetur fugiat cupiditate. Aliquid unde delectus placeat
            incidunt in, odio ipsam accusantium sed tempora, quod impedit quidem
            at, autem fugiat provident!
          </Text>
        </View>
        <View style={styles.cardFooter}>
          <TouchableOpacity
            style={styles.actionBtn}
            onPress={() =>
              openWebsite(
                'https://eleftheriabatsou.hashnode.dev/understanding-the-javascript-spread-operator-with-examples',
              )
            }
          >
            <Text style={styles.actionBtnContent}>Read More</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionBtn}
            onPress={() => openWebsite('https://www.github.com/yashPundhir')}
          >
            <Text style={styles.actionBtnContent}>Follow Me</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default ActionCard;

const styles = StyleSheet.create({
  parentContainer: {
    paddingHorizontal: 7,
    paddingTop: 7,
    paddingBottom: 14,
  },
  headingText: {
    fontSize: 24,
    fontWeight: 'semibold',
    color: '#fff',
    marginBottom: 5,
  },
  card: {
    backgroundColor: '#a0a0a0',
    borderRadius: 10,
    padding: 10,
  },
  cardElevation: {
    elevation: 4,
    shadowOffset: {
      width: 1,
      height: 1,
    },
  },
  cardHeadingWrapper: {
    paddingHorizontal: 3,
    height: 40,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardHeading: {
    fontSize: 20,
    fontWeight: 'semibold',
    color: '#101010',
  },
  cardImage: {
    marginVertical: 7,
    borderRadius: 14,
    height: 200,
    width: '100%',
  },
  cardBody: {
    paddingHorizontal: 3,
  },
  blogContent: {
    fontSize: 16,
  },
  cardFooter: {
    paddingHorizontal: 3,
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    marginVertical: 10,
  },
  actionBtn: {
    elevation: 4,
  },
  actionBtnContent: {
    color: '#fff',
    backgroundColor: '#000000',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 4,
  },
});
