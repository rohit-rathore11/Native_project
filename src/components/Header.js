import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

const Header = () => {



  return (
    <View style={styles.container}>
      <Image
        source={{ uri: 'https://randomuser.me/api/portraits/men/1.jpg' }}
        style={styles.profileImage}
      />
      <Text style={styles.username}>Rohit Rathore</Text>
      <Text style={styles.bio}>React Native Developer | Tech Enthusiast</Text>
    </View>
  );
};
const HEADER_HEIGHT = 200;

const styles = StyleSheet.create({
  container: {
             height: HEADER_HEIGHT,
    alignItems: 'center',
    paddingVertical: 20,
    backgroundColor: '#fff',
  },
  profileImage: {
    width: 90,
    height: 90,
    borderRadius: 45,
    marginBottom: 10,
  },
  username: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#222',
  },
  bio: {
    textAlign: 'center',
    fontSize: 14,
    color: '#555',
    marginTop: 5,
  },
});

export default Header;
