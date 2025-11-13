import React, { useRef, useState, useCallback } from 'react';
import { View, FlatList, Dimensions, StyleSheet } from 'react-native';
import Video from 'react-native-video';

const { height } = Dimensions.get('window');


const VIDEOS = [
  { id: '1', uri: 'https://www.w3schools.com/html/mov_bbb.mp4' },
  { id: '2', uri: 'https://www.w3schools.com/html/mov_bbb.mp4' },
  { id: '3', uri: 'https://www.w3schools.com/html/mov_bbb.mp4' },
  { id: '4', uri: 'https://sample-videos.com/video123/mp4/480/elephants.mp4' },
];

export default function VideosTab() {
  const [activeVideo, setActiveVideo] = useState(null);
  const viewabilityConfig = useRef({ itemVisiblePercentThreshold: 30 }).current;
  const flatListRef = useRef(null);

  const onViewableItemsChanged = useCallback(({ viewableItems }) => {
    if (viewableItems.length > 0) {
      setActiveVideo(viewableItems[0].item.id);
    }
  }, []);

  const renderItem = ({ item }) => (
    <View style={styles.videoCard}>
      <Video
        source={{ uri: item.uri }}
        style={styles.video}
        resizeMode="cover"
        repeat
        paused={activeVideo !== item.id}
        playWhenInactive={false}
        playInBackground={false}
      />
    </View>
  );

  return (
    <FlatList
      ref={flatListRef}
      data={VIDEOS}
      keyExtractor={(item) => item.id}
      renderItem={renderItem}
      pagingEnabled={false}
      showsVerticalScrollIndicator={false}
      onViewableItemsChanged={onViewableItemsChanged}
      viewabilityConfig={viewabilityConfig}
    />
  );
}

const styles = StyleSheet.create({
  videoCard: {
    height: height * 0.6,
    margin: 12,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: '#000',
    elevation: 4,
  },
  video: {
    width: '100%',
    height: '100%',
  },
});
