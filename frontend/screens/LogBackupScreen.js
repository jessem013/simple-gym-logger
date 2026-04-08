import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Alert,
} from 'react-native';
import { createLog } from '../src/api';

export default function LogScreen({ route, navigation }) {
  const { exerciseId, token } = route.params;
  const [sets, setSets] = useState([
    { weight: '', reps: '', rpe: '' },
  ]);

  const handleAddSet = () => {
    setSets([...sets, { weight: '', reps: '', rpe: '' }]);
  };

  const handleChange = (index, field, value) => {
    const updated = [...sets];
    updated[index][field] = value;
    setSets(updated);
  };

  const handleSubmit = async () => {
    if (!sets.length) return Alert.alert('Add at least one set.');

    // fatigue accumlation based on rpe
    let fatigueAccumulator = 0;
    const processedSets = sets.map(({ weight, reps, rpe }) => {
      const w = parseFloat(weight);
      const r = parseInt(reps);
      const rp = parseFloat(rpe);
      const raw1RM = isNaN(w) || isNaN(r) ? 0 : w * (1 + r / 30);
      const fatigueMultiplier = 1 + (fatigueAccumulator * 0.01); // 1% boost per RPE point accumulated
      const adjusted1RM = raw1RM * fatigueMultiplier;
      fatigueAccumulator += isNaN(rp) ? 0 : rp;
      return {
        weight: w,
        reps: r,
        rpe: rp,
        estimatedOneRepMax: adjusted1RM,
      };
    });

    const avg1RM =
      processedSets.reduce((sum, s) => sum + (s.estimatedOneRepMax || 0), 0) /
      processedSets.length;

    try {
      await createLog(token, exerciseId, {
        sets: processedSets,
        averageOneRepMax: avg1RM,
      });
      Alert.alert('Log added!');
      navigation.goBack();
    } catch (err) {
      console.error(err);
      Alert.alert('Error logging workout');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Log Workout</Text>

      <FlatList
        data={sets}
        keyExtractor={(_, i) => i.toString()}
        renderItem={({ item, index }) => (
          <View style={styles.setContainer}>
            <Text style={styles.setLabel}>Set {index + 1}</Text>
            <TextInput
              style={styles.input}
              placeholder="Weight (kg)"
              placeholderTextColor="#888"
              keyboardType="numeric"
              value={item.weight}
              onChangeText={(text) => handleChange(index, 'weight', text)}
            />
            <TextInput
              style={styles.input}
              placeholder="Reps"
              placeholderTextColor="#888"
              keyboardType="numeric"
              value={item.reps}
              onChangeText={(text) => handleChange(index, 'reps', text)}
            />
            <TextInput
              style={styles.input}
              placeholder="RPE"
              placeholderTextColor="#888"
              keyboardType="numeric"
              value={item.rpe}
              onChangeText={(text) => handleChange(index, 'rpe', text)}
            />
          </View>
        )}
      />

      <TouchableOpacity style={styles.addButton} onPress={handleAddSet}>
        <Text style={styles.addButtonText}>+ Add Set</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.saveButton} onPress={handleSubmit}>
        <Text style={styles.saveButtonText}>Save Log</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
    padding: 16,
  },
  title: {
    fontSize: 22,
    color: '#fff',
    fontWeight: 'bold',
    marginBottom: 16,
  },
  setContainer: {
    backgroundColor: '#1e1e1e',
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
  },
  setLabel: {
    color: '#fff',
    fontWeight: 'bold',
    marginBottom: 6,
  },
  input: {
    backgroundColor: '#2a2a2a',
    color: '#fff',
    padding: 10,
    borderRadius: 6,
    marginBottom: 10,
  },
  addButton: {
    backgroundColor: '#BB86FC',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 12,
  },
  addButtonText: {
    color: '#000',
    fontWeight: 'bold',
    fontSize: 16,
  },
  saveButton: {
    backgroundColor: '#03DAC5',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  saveButtonText: {
    color: '#000',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
