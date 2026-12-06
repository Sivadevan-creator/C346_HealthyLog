import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Edit = ({ navigation, route }) => {
  const { index, name: initialName, calories: initialCalories } = route.params;

  const [name, setName] = useState(initialName);
  const [calories, setCalories] = useState(initialCalories.toString());

  const saveEdit = async () => {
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
      let jsondata = JSON.parse(datastr);

      jsondata[index] = {
        ...jsondata[index],
        name: name.trim(),
        calories: calNum,
      };

      await AsyncStorage.setItem('caloriedata', JSON.stringify(jsondata));
      navigation.navigate('Home');
    } catch (error) {
      Alert.alert('Error', 'Could not update item');
    }
  };

  const deleteItem = () => {
    Alert.alert(
        'Confirm Delete',
        'Are you sure you want to delete this food item?',
        [
          { text: 'Cancel', style: 'cancel' },
          {
            text: 'Delete',
            style: 'destructive',
            onPress: async () => {
              try {
                let datastr = await AsyncStorage.getItem('caloriedata');
                let jsondata = JSON.parse(datastr);
                jsondata.splice(index, 1);
                await AsyncStorage.setItem('caloriedata', JSON.stringify(jsondata));
                navigation.navigate('Home');
              } catch (error) {
                Alert.alert('Error', 'Could not delete item');
              }
            },
          },
        ]
    );
  };

  return (
      <View style={styles.container}>
        <Text style={styles.title}>Edit Food Item</Text>

        <Text style={styles.label}>Food Name:</Text>
        <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
        />

        <Text style={styles.label}>Calories:</Text>
        <TextInput
            style={styles.input}
            value={calories}
            onChangeText={setCalories}
            keyboardType="numeric"
        />

        <View style={styles.buttonRow}>
          <View style={styles.buttonWrapper}>
            <Button title="Save Changes" onPress={saveEdit} color="#4CAF50" />
          </View>
          <View style={styles.buttonWrapper}>
            <Button title="Delete" onPress={deleteItem} color="#F44336" />
          </View>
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
    borderColor: '#07f80b',
    borderRadius: 8,
    padding: 12,
    marginBottom: 20,
    backgroundColor: '#FFFFFF',
    fontSize: 16,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 10,
  },
  buttonWrapper: {
    flex: 1,
    marginHorizontal: 5,
  },
  buttonContainer: {
    marginTop: 10,
  },
});

export default Edit;