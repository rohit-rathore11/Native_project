import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Tabs } from 'react-native-collapsible-tab-view';

export default function TaggedTab() {
  return (
    <Tabs.ScrollView>
      {Array.from({ length: 10 }).map((_, i) => (
        <View key={i} style={styles.tagCard}>
          <Text style={styles.tagText}>Tagged Post #{i + 1}</Text>
        </View>
      ))}
    </Tabs.ScrollView>
  );
}

const styles = StyleSheet.create({
  tagCard: {
    padding: 20,
    margin: 10,
    backgroundColor: '#EAF3FF',
    borderRadius: 10,
  },
  tagText: {
    fontSize: 16,
    color: '#333',
  },
});
