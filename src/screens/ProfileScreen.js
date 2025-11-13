import React from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import Header from '../components/Header';
import TabViewComponent from '../components/TabViewComponent';

const ProfileScreen = () => {
  return (
    <ScrollView stickyHeaderIndices={[1]}>
      <Header />
      <View style={styles.stickyTabs}>
        <TabViewComponent />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  stickyTabs: {
    flex: 1,
    minHeight: 600,
  },
});

export default ProfileScreen;
