import React from 'react';
import { View, Text, StyleSheet, Linking, TouchableOpacity } from 'react-native';
import { Tabs } from 'react-native-collapsible-tab-view';

export default function AboutTab() {
  return (
    <Tabs.ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>About Me</Text>
      <Text style={styles.text}>
        Hi! I'm Rohit R, React Native developer
        I love building cross-platform apps, mentoring juniors, and working on creative UI.
      </Text>

      <Text style={styles.heading}>Contact</Text>
      <TouchableOpacity onPress={() => Linking.openURL('mailto:rohit@example.com')}>
        <Text style={styles.link}>Rohit@example.com</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => Linking.openURL('https://github.com/rohitrathore')}>
        <Text style={styles.link}>github.com/rohitrathore</Text>
      </TouchableOpacity>
    </Tabs.ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingBottom: 100,
  },
  heading: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 20,
  },
  text: {
    marginTop: 10,
    fontSize: 15,
    lineHeight: 22,
  },
  link: {
    color: '#4A90E2',
    marginTop: 10,
    fontSize: 16,
  },
});
