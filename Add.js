import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';



const Add = ({ navigation }) => {
  const [name, setName] = useState('');
  const [calories, setCalories] = useState('');


  const saveItem = async () => {

    if (name.trim() === '' || calories.trim() === '') {
      Alert.alert('Error', 'Please enter both food name and calories');
      return;
    }
    const calNum = Number(calories);
    if (isNaN(calNum) || calNum <= 0) {
      Alert.alert('Error', 'Calories must be a positive number');
      return;
    }

    try {

      let datastr = await AsyncStorage.getItem('caloriedata');
      let jsondata = datastr != null ? JSON.parse(datastr) : [];


      const newItem = {
        id: Date.now().toString(),
        name: name.trim(),
        calories: calNum,
      };

      jsondata.push(newItem);


      await AsyncStorage.setItem('caloriedata', JSON.stringify(jsondata));


      navigation.navigate('Home');
    } catch (error) {
      Alert.alert('Error', 'Could not save item');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Add New Food</Text>

      <Text style={styles.label}>Food Name:</Text>
      <TextInput
        style={styles.input}
        value={name}
        onChangeText={setName}
        placeholder="e.g. Nasi Lemak"
      />

      <Text style={styles.label}>Calories:</Text>
      <TextInput
        style={styles.input}
        value={calories}
        onChangeText={setCalories}
        placeholder="e.g. 500"
        keyboardType="numeric"
      />

      <View style={styles.buttonContainer}>
        <Button title="Save Food" onPress={saveItem} color="#4CAF50" />
      </View>

      <View style={styles.buttonContainer}>
        <Button title="Cancel" onPress={() => navigation.navigate('Home')} color="#9E9E9E" />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E8F5E9',
    padding: 20,
    paddingTop: 50,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#2E7D32',
    textAlign: 'center',
    marginBottom: 30,
  },
  label: {
    fontSize: 16,
    marginBottom: 5,
    color: '#333',
  },
  input: {
    borderWidth: 1,
    borderColor: '#4CAF50',
    borderRadius: 8,
    padding: 12,
    marginBottom: 20,
    backgroundColor: '#FFFFFF',
    fontSize: 16,
  },
  buttonContainer: {
    marginVertical: 8,
  },
});

export default Add;
