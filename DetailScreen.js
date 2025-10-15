import React, { useEffect, useState } from 'react';
import { View, Text, Image, ScrollView, ActivityIndicator, StyleSheet } from 'react-native';
import api from '../api/api';

export default function DetailScreen({ route }) {
  const { id } = route.params;
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => { fetchDetail(); }, []);

  async function fetchDetail() {
    setLoading(true);
    try {
      const res = await api.get(`/medicamentos/${id}`);
      setItem(res.data);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  }

  if (loading) return <ActivityIndicator style={{marginTop:20}} />;
  if (!item) return <Text style={{padding:12}}>No hay datos</Text>;

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: item.images[0] || item.image_url }} style={styles.mainImage} />
      <Text style={styles.title}>{item.name}</Text>
      <Text style={styles.subtitle}>{item.brand} • Q{item.price.toFixed(2)}</Text>
      <Text style={{marginTop:8}}>{item.stock > 0 ? `En existencia (${item.stock})` : 'Agotado'}</Text>

      <Text style={styles.section}>Descripción</Text>
      <Text>{item.description}</Text>

      <Text style={styles.section}>Composición</Text>
      <Text>{item.composition}</Text>

      <Text style={styles.section}>Vencimiento</Text>
      <Text>{item.expiry_date}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container:{padding:12, backgroundColor:'#fff'},
  mainImage:{width:'100%', height:220, borderRadius:8, marginBottom:8},
  title:{fontSize:20, fontWeight:'bold'},
  subtitle:{color:'#444', marginBottom:8},
  section:{marginTop:12, fontWeight:'600'}
});
