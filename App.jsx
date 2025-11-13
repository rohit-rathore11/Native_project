import React from 'react';
import { View, Text, StatusBar, SafeAreaView } from 'react-native';
import { Tabs } from 'react-native-collapsible-tab-view';
import Header from './src/components/Header'
import PostsTab from './src/components/PostTab'
import VideoTab from './src/components/VideoTab'
import TaggedTab from './src/components/TaggedTab'
import AboutTab from './src/components/AboutTab'



export default function App() {
  const HEADER_HEIGHT = 200;
  return (
    <SafeAreaView style={{ marginTop :60 , flex: 1, backgroundColor: 'white' }}>
      <StatusBar barStyle="light-content" backgroundColor="#4A90E2" />
      <Tabs.Container
      renderHeader={Header}
      headerHeight={HEADER_HEIGHT}
      allowHeaderOverscroll={false}
    >
      <Tabs.Tab name="Posts">
        <PostsTab />
      </Tabs.Tab>
      <Tabs.Tab name="Videos">
        <VideoTab />
      </Tabs.Tab>
      <Tabs.Tab name="Tagged">
        <TaggedTab />
      </Tabs.Tab>
      <Tabs.Tab name="About">
        <AboutTab />
      </Tabs.Tab>
    </Tabs.Container>
    </SafeAreaView>
  );
}
