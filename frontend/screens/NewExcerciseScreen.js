import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';
import { createExercise } from '../src/api';

export default function NewExerciseScreen({ navigation }) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  const handleAddExercise = async () => {
    if (!name) {
      Alert.alert('Please enter a name for the exercise');
      return;
    }

    try {
      const newExercise = {
        userId: '64f66d489d98a8e2cf9e6f2b', // 👈 Replace this with your actual MongoDB user ID
        name,
        description,
      };
      console.log(newExercise)
      await createExercise(null, newExercise); // Replace with actual token

      Alert.alert('Exercise added successfully');
      navigation.navigate('Exercises'); // Navigate back to the exercise list after adding
    } catch (error) {
      console.error('Error adding exercise:', error);
      Alert.alert('Error adding exercise, please try again.');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Exercise Name</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter exercise name"
        value={name}
        onChangeText={setName}
      />

      <Text style={styles.label}>Description (optional)</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter description"
        value={description}
        onChangeText={setDescription}
      />

      <Button title="Add Exercise" onPress={handleAddExercise} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
    padding: 16,
  },
  label: {
    color: '#fff',
    fontSize: 16,
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#1e1e1e',
    color: '#fff',
    borderRadius: 6,
    padding: 10,
    marginBottom: 16,
  },
});