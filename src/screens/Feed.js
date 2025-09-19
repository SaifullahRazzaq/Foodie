import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import sampleData from '../../data/recipes.json';

export default function Feed({ navigation }) {
  const [recipes, setRecipes] = useState([]);

  useEffect(() => {
    setRecipes(sampleData);
  }, []);

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate('RecipeDetail', { recipe: item })}
    >
      <Text style={styles.title}>{item.title}</Text>
      <Text numberOfLines={2} style={styles.desc}>{item.description}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.topRow}>
        <Ionicons
          name="add-circle"
          size={28}
          color="#ff7043"
          onPress={() => navigation.navigate('AddRecipe')}
        />
        <Ionicons
          name="heart"
          size={28}
          color="#ff7043"
          onPress={() => navigation.navigate('Favorites')}
        />
      </View>
      <FlatList
        data={recipes}
        keyExtractor={(r) => r.id.toString()}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12, backgroundColor: '#fff' },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  card: {
    padding: 16,
    borderWidth: 1,
    borderColor: '#eee',
    borderRadius: 12,
    backgroundColor: '#fafafa',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  title: { fontSize: 16, fontWeight: 'bold', marginBottom: 4, color: '#333' },
  desc: { color: '#666' },
});
