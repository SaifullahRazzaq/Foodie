import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Ionicons } from '@expo/vector-icons';

export default function RecipeDetail({ route }) {
  const { recipe } = route.params;
  const [fav, setFav] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem('@favorites').then((json) => {
      const arr = json ? JSON.parse(json) : [];
      setFav(arr.some((r) => r.id === recipe.id));
    });
  }, []);

  const toggleFav = async () => {
    const json = await AsyncStorage.getItem('@favorites');
    const arr = json ? JSON.parse(json) : [];
    const exists = arr.some((r) => r.id === recipe.id);
    let newArr;

    if (exists) {
      newArr = arr.filter((r) => r.id !== recipe.id);
    } else {
      newArr = [...arr, recipe];
    }

    await AsyncStorage.setItem('@favorites', JSON.stringify(newArr));
    setFav(!exists);
    Alert.alert(exists ? 'Removed from favorites' : 'Added to favorites');
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{recipe.title}</Text>
        <TouchableOpacity onPress={toggleFav}>
          <Ionicons name={fav ? 'heart' : 'heart-outline'} size={28} color="#ff7043" />
        </TouchableOpacity>
      </View>
      <Text style={styles.subtitle}>Ingredients</Text>
      {recipe.ingredients.map((ing, i) => (
        <Text key={i} style={styles.text}>• {ing}</Text>
      ))}
      <Text style={styles.subtitle}>Instructions</Text>
      <Text style={styles.text}>{recipe.instructions}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 12, color: '#333' },
  subtitle: { fontSize: 16, fontWeight: '600', marginTop: 12, color: '#444' },
  text: { marginTop: 4, fontSize: 14, color: '#555' },
});
