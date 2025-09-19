import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Feed from './src/screens/Feed';
import RecipeDetail from './src/screens/RecipeDetail';
import AddRecipe from './src/screens/AddRecipe';
import Favorites from './src/screens/Favorites';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Feed">
        <Stack.Screen name="Feed" component={Feed} options={{ title: 'Foodie' }} />
        <Stack.Screen name="RecipeDetail" component={RecipeDetail} options={{ title: 'Recipe' }} />
        <Stack.Screen name="AddRecipe" component={AddRecipe} options={{ title: 'Add Recipe' }} />
        <Stack.Screen name="Favorites" component={Favorites} options={{ title: 'Favorites' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
