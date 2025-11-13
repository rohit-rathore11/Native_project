import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, useWindowDimensions } from 'react-native';
import { TabView, SceneMap, TabBar } from 'react-native-tab-view';

const PostsRoute = () => (
  <ScrollView contentContainerStyle={styles.scrollContainer}>
    {Array.from({ length: 12 }).map((_, i) => (
      <View key={i} style={styles.postBox}>
        <Text>📸 Post {i + 1}</Text>
      </View>
    ))}
  </ScrollView>
);

const VideosRoute = () => (
  <ScrollView contentContainerStyle={styles.scrollContainer}>
    {Array.from({ length: 6 }).map((_, i) => (
      <View key={i} style={styles.postBox}>
        <Text>🎥 Video {i + 1}</Text>
      </View>
    ))}
  </ScrollView>
);

const TaggedRoute = () => (
  <ScrollView contentContainerStyle={styles.scrollContainer}>
    {Array.from({ length: 8 }).map((_, i) => (
      <View key={i} style={styles.postBox}>
        <Text>🏷️ Tagged Item {i + 1}</Text>
      </View>
    ))}
  </ScrollView>
);

const AboutRoute = () => (
  <ScrollView contentContainerStyle={styles.scrollContainer}>
    <Text style={{ textAlign: 'center', marginTop: 10 }}>
       Contact: rohitrathore@example.com
    </Text>
    <Text style={{ textAlign: 'center', marginTop: 5 }}>
       About: Mobile Developer passionate about UI/UX and scalable systems.
    </Text>
  </ScrollView>
);

const renderScene = SceneMap({
  posts: PostsRoute,
  videos: VideosRoute,
  tagged: TaggedRoute,
  about: AboutRoute,
});

const TabViewComponent = () => {
  const layout = useWindowDimensions();
  const [index, setIndex] = useState(0);
  const [routes] = useState([
    { key: 'posts', title: 'Posts' },
    { key: 'videos', title: 'Videos' },
    { key: 'tagged', title: 'Tagged' },
    { key: 'about', title: 'About' },
  ]);

  return (
    <TabView
      navigationState={{ index, routes }}
      renderScene={renderScene}
      onIndexChange={setIndex}
      initialLayout={{ width: layout.width }}
      renderTabBar={(props) => (
        <TabBar
          {...props}
          style={styles.tabBar}
          indicatorStyle={styles.indicator}
          labelStyle={styles.label}
        />
      )}
    />
  );
};

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: '#fff',
  },
  indicator: {
    backgroundColor: '#007bff',
    height: 3,
  },
  label: {
    color: '#000',
    fontWeight: '600',
  },
  scrollContainer: {
    padding: 10,
  },
  postBox: {
    backgroundColor: '#f2f2f2',
    marginBottom: 10,
    padding: 20,
    borderRadius: 8,
    alignItems: 'center',
  },
});

export default TabViewComponent;
