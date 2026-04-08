import React from 'react';
import { LineChart } from 'react-native-chart-kit';
import { View, Dimensions } from 'react-native';

const screenWidth = Dimensions.get('window').width;

export default function ExerciseProgressGraph({ logs }) {
  // ✅ Sanitize the logs safely inside the component
  const sanitisedLogs = logs.map((log) => {
    const value = parseFloat(log.averageOneRepMax);
    return {
      ...log,
      averageOneRepMax: isFinite(value) ? value : 0,
    };
  });

  console.log("Graph data points:", sanitisedLogs.map((log) => log.averageOneRepMax));
  const data = {
    labels: sanitisedLogs.map((log, index) => `#${index + 1}`),
    datasets: [
      {
        data: sanitisedLogs.map((log) => log.averageOneRepMax),
      },
    ],
  };

  return (
    <View>
      <LineChart
        data={data}
        width={screenWidth - 32}
        height={220}
        yAxisLabel=""
        yAxisSuffix="kg"
        chartConfig={{
          backgroundColor: '#e26a00',
          backgroundGradientFrom: '#fb8c00',
          backgroundGradientTo: '#ffa726',
          decimalPlaces: 2,
          color: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
          labelColor: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
          style: { borderRadius: 16 },
          propsForDots: {
            r: '6',
            strokeWidth: '2',
            stroke: '#ffa726',
          },
        }}
        bezier
        style={{
          marginVertical: 8,
          borderRadius: 16,
        }}
      />
    </View>
  );
}
