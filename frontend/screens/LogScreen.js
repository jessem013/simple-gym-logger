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
import DateTimePicker from '@react-native-community/datetimepicker';

export default function LogScreen({ route, navigation }) {
  const { exerciseId, token } = route.params;
  const [weight, setWeight] = useState('');
  const [reps, setReps] = useState('');
  const [rpe, setRpe] = useState('');
  const [date, setDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);

// This is the single-set logic
const handleSubmit = async () => {
  // Basic validation
  if (!weight || !reps || !rpe) {
    return Alert.alert('Error', 'Please enter all fields.');
  }

  const w = parseFloat(weight);
  const r = parseInt(reps);
  const rp = parseFloat(rpe);

  // Epley formula: 1RM = weight * (1 + reps / 30)
  const oneRepMax = isNaN(w) || isNaN(r) ? 0 : w * (1 + r / 30);

  try {
    // The API call to your backend
    await createLog(token, exerciseId, {
      weight: w,
      reps: r,
      rpe: rp,
      oneRepMax: oneRepMax,
      date: date.toISOString(), // Send the date to the backend
    });
    Alert.alert('Log added!');
    navigation.goBack();
  } catch (err) {
    console.error(err);
    Alert.alert('Error logging workout');
  }
};

const onDateChange = (event, selectedDate) => {
  const currentDate = selectedDate || date;
  setShowDatePicker(false);
  setDate(currentDate);
};

return (
  <View style={styles.container}>
    <Text style={styles.title}>Log Workout</Text>

    {/* Date Picker */}
    <View style={styles.inputContainer}>
      <Text style={styles.label}>Date:</Text>
      <TouchableOpacity onPress={() => setShowDatePicker(true)}>
        <TextInput
          style={styles.input}
          value={date.toLocaleDateString()}
          editable={false}
          placeholderTextColor="#888"
        />
      </TouchableOpacity>
      {showDatePicker && (
        <DateTimePicker
          value={date}
          mode="date"
          display="default"
          onChange={onDateChange}
        />
      )}
    </View>
    
    {/* Single Set Inputs */}
    <View style={styles.setContainer}>
      <Text style={styles.setLabel}>Top Set</Text>
      <TextInput
        style={styles.input}
        placeholder="Weight (kg)"
        placeholderTextColor="#888"
        keyboardType="numeric"
        value={weight}
        onChangeText={setWeight}
      />
      <TextInput
        style={styles.input}
        placeholder="Reps"
        placeholderTextColor="#888"
        keyboardType="numeric"
        value={reps}
        onChangeText={setReps}
      />
      <TextInput
        style={styles.input}
        placeholder="RPE"
        placeholderTextColor="#888"
        keyboardType="numeric"
        value={rpe}
        onChangeText={setRpe}
      />
    </View>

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
  textAlign: 'center',
},
setContainer: {
  backgroundColor: '#1e1e1e',
  padding: 12,
  borderRadius: 8,
  marginBottom: 12,
},
inputContainer: {
  marginBottom: 15,
},
setLabel: {
  color: '#fff',
  fontWeight: 'bold',
  marginBottom: 6,
},
label: {
  fontSize: 16,
  color: '#fff',
  marginBottom: 5,
},
input: {
  backgroundColor: '#2a2a2a',
  color: '#fff',
  padding: 10,
  borderRadius: 6,
  marginBottom: 10,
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