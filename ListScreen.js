import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, FlatList, Image, TouchableOpacity, ActivityIndicator, StyleSheet } from 'react-native';
import api from '../api/api';

export default function ListScreen({ navigation }) {
  const [query, setQuery] = useState('');
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => { fetchMedications(); }, []);

  async function fetchMedications(params = {}) {
    setLoading(true);
    try {
      const res = await api.get('/medicamentos', { params: { _limit: 50, ...params } });
      setData(res.data);
    } catch (err) {
      console.error(err);
      setData([]);
    }
    setLoading(false);
  }

  function onPressItem(item) {
    navigation.navigate('Detail', { id: item.id });
  }

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Buscar medicamento..."
        value={query}
        onChangeText={t => setQuery(t)}
        onSubmitEditing={() => fetchMedications({ q: query })}
        style={styles.search}
      />
      {loading ? <ActivityIndicator style={{marginTop:20}} /> : (
        <FlatList
          data={data}
          keyExtractor={i => i.id}
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.card} onPress={() => onPressItem(item)}>
              <Image source={{ uri: item.image_url }} style={styles.image} />
              <View style={styles.info}>
                <Text style={styles.name}>{item.name}</Text>
                <Text>{item.brand} • Q{item.price.toFixed(2)}</Text>
                <Text numberOfLines={2} style={styles.short}>{item.short_description}</Text>
              </View>
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container:{flex:1, padding:12, backgroundColor:'#fff'},
  search:{height:40, borderColor:'#ccc', borderWidth:1, borderRadius:8, paddingHorizontal:10, marginBottom:8},
  card:{flexDirection:'row', padding:8, borderBottomWidth:1, borderColor:'#eee'},
  image:{width:72, height:72, borderRadius:6},
  info:{flex:1, marginLeft:10},
  name:{fontWeight:'bold', fontSize:16},
  short:{color:'#666'}
});
