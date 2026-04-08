import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, ActivityIndicator, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { getLogs, deleteLog } from '../src/api';
import ExerciseProgressGraph from '../components/ExerciseProgressGraph';

export default function ExerciseDetailScreen({ route, navigation }) {
  const { exerciseId, token } = route.params;
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLogs();
  }, []);

  const fetchLogs = async () => {
    try {
      const data = await getLogs(token, exerciseId);
      setLogs(data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching logs:', error);
      setLoading(false);
    }
  };

  const handleDelete = async (logId) => {
    try {
      await deleteLog(token, logId);
      setLogs((prev) => prev.filter((log) => log._id !== logId));
    } catch (error) {
      console.error('Error deleting log:', error);
      Alert.alert('Failed to delete log');
    }
  };

  if (loading) {
    return <ActivityIndicator size="large" />;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Exercise Progress</Text>
      <ExerciseProgressGraph logs={logs} />

      <Text style={styles.subtitle}>Logs</Text>
      <FlatList
        data={logs}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <View style={styles.logItem}>
            <View style={styles.logHeader}>
              <Text style={styles.logText}>
                Date: {new Date(item.date).toLocaleDateString()}
              </Text>
              <TouchableOpacity onPress={() => handleDelete(item._id)}>
                <Text style={styles.deleteText}>✕</Text>
              </TouchableOpacity>
            </View>

            <Text style={styles.logText}>
              Avg 1RM: {item.averageOneRepMax?.toFixed(1)} kg
            </Text>

            {item.sets?.map((set, idx) => (
              <Text key={idx} style={styles.logText}>
                Set {idx + 1}: {set.weight}kg × {set.reps} reps @ RPE {set.rpe}
              </Text>
            ))}
          </View>
        )}
      />

      <TouchableOpacity
        style={styles.logButton}
        onPress={() => navigation.navigate('Log', { exerciseId, token })}
      >
        <Text style={styles.logButtonText}>Log Info</Text>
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
    color: '#ffffff',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  subtitle: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 24,
    marginBottom: 8,
  },
  logItem: {
    backgroundColor: '#1e1e1e',
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
  },
  logHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logText: {
    color: '#ffffff',
    fontSize: 14,
    marginTop: 4,
  },
  deleteText: {
    color: 'red',
    fontSize: 18,
    fontWeight: 'bold',
    padding: 4,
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
