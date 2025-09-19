import React, {useEffect, useState} from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Button } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function Favorites({navigation}){
  const [items, setItems] = useState([]);

  useEffect(()=>{
    const unsub = navigation.addListener('focus', ()=>{
      AsyncStorage.getItem('@favorites').then(json=>{
        const arr = json ? JSON.parse(json) : [];
        setItems(arr);
      });
    });
    return unsub;
  },[navigation]);

  return (
    <View style={styles.container}>
      {items.length===0 ? <Text>No favorites yet</Text> :
        <FlatList data={items} keyExtractor={i=>i.id.toString()} renderItem={({item})=>(
          <TouchableOpacity style={styles.card} onPress={()=>navigation.navigate('RecipeDetail',{recipe:item})}>
            <Text style={styles.title}>{item.title}</Text>
          </TouchableOpacity>
        )} />
      }
      <Button title="Clear Favorites" onPress={async ()=>{ await AsyncStorage.removeItem('@favorites'); setItems([]);} } />
    </View>
  );
}

const styles = StyleSheet.create({
  container:{flex:1,padding:12},
  card:{padding:12, borderWidth:1, borderRadius:8, marginBottom:8},
  title:{fontWeight:'bold'}
});
