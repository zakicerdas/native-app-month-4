import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';


const FlexboxPlayground = () => {
  const [flexDirection, setFlexDirection] = useState('row');
  const [justifyContent, setJustifyContent] = useState('flex-start');
  const [alignItems, setAlignItems] = useState('flex-start');

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🎯 Flexbox Playground</Text>

      <View style={[styles.boxContainer, { flexDirection, justifyContent, alignItems }]}>
        <View style={[styles.box, { backgroundColor: '#FF3B30' }]} />
        <View style={[styles.box, { backgroundColor: '#007AFF' }]} />
        <View style={[styles.box, { backgroundColor: '#34C759' }]} />
      </View>

      {/* Control Buttons */}
      <View style={styles.controls}>
        <Text style={styles.label}>Flex Direction:</Text>
        <View style={styles.buttonRow}>
          <Pressable style={styles.button} onPress={() => setFlexDirection('row')}>
            <Text style={styles.btnText}>Row</Text>
          </Pressable>
          <Pressable style={styles.button} onPress={() => setFlexDirection('column')}>
            <Text style={styles.btnText}>Column</Text>
          </Pressable>
          <Pressable style={styles.button} onPress={() => setFlexDirection('row-reverse')}>
            <Text style={styles.btnText}>Row Reverse</Text>
          </Pressable>
        </View>

        <Text style={styles.label}>Justify Content:</Text>
        <View style={styles.buttonRow}>
          <Pressable style={styles.button} onPress={() => setJustifyContent('flex-start')}>
            <Text style={styles.btnText}>Start</Text>
          </Pressable>
          <Pressable style={styles.button} onPress={() => setJustifyContent('center')}>
            <Text style={styles.btnText}>Center</Text>
          </Pressable>
          <Pressable style={styles.button} onPress={() => setJustifyContent('space-between')}>
            <Text style={styles.btnText}>Space-Between</Text>
          </Pressable>
        </View>

        <Text style={styles.label}>Align Items:</Text>
        <View style={styles.buttonRow}>
          <Pressable style={styles.button} onPress={() => setAlignItems('flex-start')}>
            <Text style={styles.btnText}>Start</Text>
          </Pressable>
          <Pressable style={styles.button} onPress={() => setAlignItems('center')}>
            <Text style={styles.btnText}>Center</Text>
          </Pressable>
          <Pressable style={styles.button} onPress={() => setAlignItems('stretch')}>
            <Text style={styles.btnText}>Stretch</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F7',
    padding: 16,
  },
  title: {
    textAlign: 'center',
    fontSize: 22,
    fontWeight: '700',
    marginVertical: 12,
    color: '#333',
  },
  boxContainer: {
    flex: 1,
    backgroundColor: '#E5E5EA',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#CCC',
    marginVertical: 16,
  },
  box: {
    width: 60,
    height: 60,
    borderRadius: 8,
  },
  controls: {
    marginBottom: 24,
  },
  label: {
    fontWeight: '600',
    marginVertical: 8,
    color: '#333',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 10,
  },
  button: {
    backgroundColor: '#007AFF',
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 12,
    minWidth: 80,
    alignItems: 'center',
  },
  btnText: {
    color: 'white',
    fontWeight: '500',
  },
});

export default FlexboxPlayground;
