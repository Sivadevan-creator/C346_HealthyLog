import React, { useState } from 'react';
import { View, Text, FlatList, Button, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { initialData } from './Data';




const Home = ({ navigation }) => {

  const [mydata, setMydata] = useState([]);


  const getData = async () => {
    try {
      let datastr = await AsyncStorage.getItem('caloriedata');
      if (datastr != null) {
        let jsondata = JSON.parse(datastr);
        setMydata(jsondata);
      } else {
        // If no saved data, use initial sample data and save it
        setMydata(initialData);
        await AsyncStorage.setItem('caloriedata', JSON.stringify(initialData));
      }
    } catch (error) {
      Alert.alert('Error', 'Could not load data');
    }
  };


  getData();


  const calculateCalories = () => {
    let total = 0;
    mydata.forEach((item) => {
      total += Number(item.calories);
    });


    const menRecommended = 2500;
    const womenRecommended = 2000;

    let menStatus = total > menRecommended ? 'Exceeded' : 'Below';
    let womenStatus = total > womenRecommended ? 'Exceeded' : 'Below';

    Alert.alert(
      'Calorie Summary',
      `Total Calories: ${total}\n\n` +
      `For Men (recommended ${menRecommended}): ${menStatus} recommended intake\n` +
      `For Women (recommended ${womenRecommended}): ${womenStatus} recommended intake`
    );
  };


  const renderItem = ({ item, index }) => {
    return (
      <TouchableOpacity
        style={styles.itemContainer}
        onPress={() => {


          navigation.navigate('Edit', { index: index, name: item.name, calories: item.calories });
        }}
      >
        <Text style={styles.itemText}>{item.name}</Text>
        <Text style={styles.calorieText}>{item.calories} cal</Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>

      <Text style={styles.title}>HealthyLog Calorie Tracker</Text>
      <Text style={styles.subtitle}>Track your daily food intake</Text>

      <FlatList
        data={mydata}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        style={styles.list}
        contentContainerStyle={styles.listContent}
      />


      <View style={styles.buttonRow}>
        <View style={styles.buttonWrapper}>
          <Button
            title="Add Food"
            onPress={() => navigation.navigate('Add')}
            color="#4CAF50"
          />
        </View>
        <View style={styles.buttonWrapper}>
          <Button
            title="Calculate Calories"
            onPress={calculateCalories}
            color="#FF9800"
          />
        </View>
      </View>
    </View>
  );
};


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E8F5E9',
    paddingTop: 50,
    paddingHorizontal: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2E7D32',
    textAlign: 'center',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: '#558B2F',
    textAlign: 'center',
    marginBottom: 20,
  },
  list: {
    flex: 1,
  },
  listContent: {
    paddingBottom: 20,
  },
  itemContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 15,
    marginVertical: 6,
    borderRadius: 10,

  },
  itemText: {
    fontSize: 18,
    color: '#333',
    flex: 1,
  },
  calorieText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#E65100',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginVertical: 15,
  },
  buttonWrapper: {
    flex: 1,
    marginHorizontal: 5,
  },
});

export default Home;
