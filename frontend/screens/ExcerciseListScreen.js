import React, { useEffect, useCallback, useState } from 'react';
import { View, Text, Button, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { getExercises } from '../src/api';
import { useFocusEffect } from '@react-navigation/native';

export default function ExerciseListScreen({ navigation }) {
  const [exercises, setExercises] = useState([]);

  useFocusEffect(
    useCallback(() => {
      const fetchExercises = async () => {
        const data = await getExercises('your_token_here');
        setExercises(data);
      };
  
      fetchExercises();
    }, [])
  );

  return (
    <View style={styles.container}>

      <FlatList
        data={exercises}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <View style={styles.exerciseItem}>
            <Text style={styles.exerciseText}>{item.name}</Text>
          <TouchableOpacity
            style={styles.logButton}
            onPress={() =>
              navigation.navigate('ExerciseDetail', { exerciseId: item._id })
            }
          >
            <Text style={styles.logButtonText}>View Details</Text>
          </TouchableOpacity>
          </View>
        )}
      />
        <TouchableOpacity
          style={styles.logButton}
          onPress={() => navigation.navigate('NewExercise')}
        >
          <Text style={styles.logButtonText}>Add New Exercise</Text>
        </TouchableOpacity>
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212', // Dark background color
    padding: 16,
  },
  exerciseItem: {
    backgroundColor: '#1e1e1e', // Darker gray for exercise item background
    marginBottom: 10,
    padding: 15,
    borderRadius: 8,
  },
  exerciseText: {
    color: '#ffffff', // White text for better contrast
    fontSize: 16,
    marginBottom: 8,
  },
  logItem: {
    backgroundColor: '#1e1e1e',
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
  },
  logText: {
    color: '#ffffff',
    fontSize: 14,
  },
  logButton: {
    backgroundColor: '#03DAC5',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 16,
  },
  logButtonText: {
    color: '#000',
    fontWeight: 'bold',
    fontSize: 16,
  },
});