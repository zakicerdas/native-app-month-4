
import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  Button,
  Alert,
  Pressable,
  TouchableOpacity,
  TouchableHighlight,
  TouchableWithoutFeedback,
  Animated,
  PanResponder,
  PanResponderInstance,
  StyleSheet,
  ScrollView,
} from 'react-native';


const GestureTouchDemo: React.FC = () => {

  const [loading, setLoading] = useState<boolean>(false);

  const handleButtonPress = () => {
    if (loading) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      Alert.alert('Button ditekan', 'Operasi selesai 😎');
    }, 1200);
  };

  const handlePressable = () => Alert.alert('Pressable!', 'Kamu menekan tombol biru');
  const handleLongPress = () => Alert.alert('Long Press', 'Kamu menahan tombolnya 😤');

  const handleOpacity = () => Alert.alert('TouchableOpacity', 'Ditekan dengan efek opacity');
  const handleHighlight = () => Alert.alert('TouchableHighlight', 'Ditekan dengan efek highlight');
  const handleNoFeedback = () => console.log('Area ditekan tanpa efek');


  const pan = useRef(new Animated.ValueXY()).current;

  const panResponder = useRef<PanResponderInstance>(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: (_, gestureState) => {
        return Math.abs(gestureState.dx) > 2 || Math.abs(gestureState.dy) > 2;
      },
      onPanResponderMove: Animated.event(
        [null, { dx: pan.x, dy: pan.y }],
        { useNativeDriver: false } 
      ),
      onPanResponderRelease: () => {
        Animated.spring(pan, {
          toValue: { x: 0, y: 0 },
          useNativeDriver: false,
        }).start();
      },
      onPanResponderTerminate: () => {
        Animated.spring(pan, { toValue: { x: 0, y: 0 }, useNativeDriver: false }).start();
      },
    })
  ).current;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>🎯 Demo Gesture & Touch Handling (TypeScript)</Text>

      <View style={styles.section}>
        <Text style={styles.title}>1️⃣ Button (Dasar)</Text>
        <Button
          title={loading ? 'Loading...' : 'Tekan Aku'}
          onPress={handleButtonPress}
          disabled={loading}
          color="#007AFF"
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.title}>2️⃣ Pressable (Modern)</Text>
        <Pressable
          onPress={handlePressable}
          onLongPress={handleLongPress}
          hitSlop={10}
          style={({ pressed }) => [
            styles.pressable,
            pressed && { opacity: 0.85 },
          ]}
          accessibilityLabel="Tombol pressable demo"
        >
          {({ pressed }) => <Text style={styles.pressableText}>{pressed ? 'Menekan...' : 'Tekan Aku'}</Text>}
        </Pressable>
      </View>
      
      <View style={styles.section}>
        <Text style={styles.title}>3️⃣ Touchable Components (Legacy)</Text>

        <TouchableOpacity
          style={styles.touchable}
          onPress={handleOpacity}
          activeOpacity={0.7}
          accessibilityLabel="TouchableOpacity demo"
        >
          <Text style={styles.touchableText}>TouchableOpacity</Text>
        </TouchableOpacity>

        <TouchableHighlight
          style={[styles.touchable, { backgroundColor: '#007AFF' }]}
          underlayColor="#005BBB"
          onPress={handleHighlight}
          accessibilityLabel="TouchableHighlight demo"
        >
          <Text style={styles.touchableText}>TouchableHighlight</Text>
        </TouchableHighlight>

        <TouchableWithoutFeedback onPress={handleNoFeedback} accessibilityLabel="TouchableWithoutFeedback demo">
          <View style={[styles.touchable, { backgroundColor: '#FCA311' }]}>
            <Text style={styles.touchableText}>TouchableWithoutFeedback</Text>
          </View>
        </TouchableWithoutFeedback>
      </View>

      <View style={styles.section}>
        <Text style={styles.title}>4️⃣ PanResponder (Drag Sederhana)</Text>
        <View style={{ alignItems: 'center', height: 180 }}>
          <Animated.View
            {...panResponder.panHandlers}
            style={[
              styles.dragBox,
              {
                transform: [{ translateX: pan.x }, { translateY: pan.y }],
              },
            ]}
          >
            <Text style={styles.dragText}>Geser Aku 😳</Text>
          </Animated.View>
        </View>
        <Text style={styles.hintText}>Geser dan lepaskan — kotak akan kembali ke posisi semula.</Text>
      </View>

      <Text style={styles.footer}>— Selesai —</Text>
    </ScrollView>
  );
};

export default GestureTouchDemo;

const styles = StyleSheet.create({
  container: {
    paddingVertical: 40,
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
    paddingHorizontal: 12,
  },
  header: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 20,
    color: '#222',
  },
  section: {
    marginVertical: 14,
    alignItems: 'center',
    width: '100%',
  },
  title: {
    fontWeight: '600',
    fontSize: 16,
    marginBottom: 10,
    color: '#333',
    alignSelf: 'flex-start',
    marginLeft: 8,
  },

  // Pressable
  pressable: {
    backgroundColor: '#1E90FF',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: 'center',
  },
  pressableText: {
    color: '#fff',
    fontWeight: '600',
  },

  // Touchable
  touchable: {
    backgroundColor: '#00B4D8',
    paddingVertical: 12,
    paddingHorizontal: 22,
    borderRadius: 8,
    marginVertical: 6,
    width: '100%',
    alignItems: 'center',
  },
  touchableText: {
    color: '#fff',
    fontWeight: '600',
  },

  // Drag box
  dragBox: {
    width: 120,
    height: 120,
    backgroundColor: '#FF006E',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  dragText: {
    color: '#fff',
    fontWeight: '700',
  },

  hintText: {
    marginTop: 8,
    color: '#666',
    fontSize: 13,
  },

  footer: {
    marginTop: 30,
    fontSize: 14,
    color: '#555',
  },
});
