import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const Counter = () => {
  // TODO: Add useState for count
  const[count, setCount]= useState(0);
  // TODO: Add increment function
  const increment = () => setCount(prev => prev + 1);
  // TODO: Add decrement function
  const decrement = () => setCount(prev => prev - 1);
  // TODO: Add reset function
  const reset = () => setCount(0);
  
  return (
    <View style={styles.container}>
      {/* TODO: Display count */}
      <Text style={styles.countText}>Count: {count}</Text>
      {/* TODO: Add buttons */}
      <View style={{ flexDirection: 'row' }}>
        <TouchableOpacity style={styles.button} onPress={decrement}>
          <Text style={styles.buttonText}>-1</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={reset}>
          <Text style={styles.buttonText}>Reset</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={increment}>
          <Text style={styles.buttonText}>+1</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: 'center',
  },
  countText: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#007AFF',
    padding: 10,
    margin: 5,
    borderRadius: 5,
    minWidth: 80,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
  },
});

export default Counter;
