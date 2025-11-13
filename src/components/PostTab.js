import React from 'react';
import { View, Image, StyleSheet, Dimensions } from 'react-native';
import { Tabs } from 'react-native-collapsible-tab-view';

const { width } = Dimensions.get('window');
const ITEM_SIZE = width / 3;

export default function PostsTab() {
  const images = Array.from({ length: 25 }).map((_, i) => 
    `https://i.pravatar.cc/150?img=${i}`
  );

  return (
    <Tabs.ScrollView contentContainerStyle={styles.container}>
      <View style={styles.grid}>
        {images.map((img, i) => (
          <Image key={i} source={{ uri: img }} style={styles.image} />
        ))}
      </View>
    </Tabs.ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingBottom: 50,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  image: {
    width: ITEM_SIZE,
    height: ITEM_SIZE,
  },
});
