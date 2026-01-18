import { Image, StyleSheet, Text, View } from 'react-native';

const ContactList = () => {
  const friendsList = [
    {
      uid: 'f1a2b3c4',
      name: 'Alex Chen',
      status: 'Available for coffee',
      imgUrl: 'https://i.pravatar.cc/150?img=1',
    },
    {
      uid: 'd5e6f7g8',
      name: 'Sarah Miller',
      status: 'Working remotely today',
      imgUrl: 'https://i.pravatar.cc/150?img=5',
    },
    {
      uid: 'h9i0j1k2',
      name: 'Marcus Johnson',
      status: 'At the gym',
      imgUrl: 'https://i.pravatar.cc/150?img=12',
    },
    {
      uid: 'l3m4n5o6',
      name: 'Emily Rodriguez',
      status: 'On vacation in Bali',
      imgUrl: 'https://i.pravatar.cc/150?img=9',
    },
    {
      uid: 'p7q8r9s0',
      name: 'David Kim',
      status: 'Busy with meetings',
      imgUrl: 'https://i.pravatar.cc/150?img=33',
    },
    {
      uid: 't1u2v3w4',
      name: 'Jessica Brown',
      status: 'Reading a good book',
      imgUrl: 'https://i.pravatar.cc/150?img=47',
    },
    {
      uid: 'x5y6z7a8',
      name: "Ryan O'Connor",
      status: 'Coding new features',
      imgUrl: 'https://i.pravatar.cc/150?img=15',
    },
    {
      uid: 'b9c0d1e2',
      name: 'Priya Patel',
      status: 'Available',
      imgUrl: 'https://i.pravatar.cc/150?img=20',
    },
  ];

  return (
    <View style={styles.parentContainer}>
      <Text style={styles.headingText}>Contact List</Text>

      <View style={styles.listContainer}>
        {friendsList.map((friend, index) => (
          <View
            key={friend.uid}
            style={
              index % 2 === 0
                ? styles.flexLeftContainer
                : styles.flexRightContainer
            }
          >
            <View
              style={[
                styles.contactInfoContainer,
                index % 2 === 0 ? styles.cardLeftDir : styles.cardRightDir,
              ]}
            >
              <Image
                source={{
                  uri: friend.imgUrl,
                }}
                style={styles.cardAvatar}
              />
              <View style={styles.cardContent}>
                <Text style={styles.title}>{friend.name}</Text>
                <Text style={styles.status}>{friend.status}</Text>
              </View>
            </View>
          </View>
        ))}
      </View>
    </View>
  );
};

export default ContactList;

const styles = StyleSheet.create({
  parentContainer: {
    paddingHorizontal: 7,
    paddingTop: 7,
    paddingBottom: 14,
  },
  headingText: {
    color: '#c0c0c0',
    fontSize: 24,
    fontWeight: 'semibold',
    paddingBottom: 8,
  },
  listContainer: {
    gap: 16,
  },
  flexLeftContainer: {
    alignItems: 'flex-start',
  },
  flexRightContainer: {
    alignItems: 'flex-end',
  },
  contactInfoContainer: {
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 7,
    borderColor: '#606060',
    backgroundColor: '#404040',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
  },
  cardLeftDir: {
    flexDirection: 'row',
  },
  cardRightDir: {
    flexDirection: 'row-reverse',
  },
  cardAvatar: {
    height: 40,
    width: 40,
    borderRadius: 20,
  },
  cardContent: {},
  title: {
    color: '#fff',
    fontSize: 18,
  },
  status: {
    color: '#c0c0c0',
  },
});
