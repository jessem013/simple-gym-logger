import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import LoginScreen from '../frontend/screens/LoginScreen';
import ExerciseListScreen from './screens/ExcerciseListScreen';
import ExerciseDetailScreen from './screens/ExcerciseDetailScreen';
import LogScreen from './screens/LogScreen';
import HomeScreen from './screens/HomeScreen';
import NewExerciseScreen from './screens/NewExcerciseScreen';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Exersises">
        <Stack.Screen name='Home' component={HomeScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Exercises" component={ExerciseListScreen} />
        <Stack.Screen name="ExerciseDetail" component={ExerciseDetailScreen} />
        <Stack.Screen name="Log" component={LogScreen} />
        <Stack.Screen name="NewExercise" component={NewExerciseScreen}/>
      </Stack.Navigator>
    </NavigationContainer>
  );
}