import React, { useState } from 'react';
import { View, Text, FlatList, Image, Button, StyleSheet, Alert } from 'react-native';

export default function LojaScreen() {
  const [produtos] = useState([
    { id: '1', nome: 'Smartphone', descricao: 'Um ótimo smartphone', preco: 'R$ 1.500,00', imagem: require('../img/smartphone.jpg') },
    { id: '2', nome: 'Notebook', descricao: 'Notebook potente', preco: 'R$ 3.200,00', imagem: require('../img/notebook.jpg') },
    { id: '3', nome: 'Fone de Ouvido', descricao: 'Fone com som de qualidade', preco: 'R$ 200,00', imagem: require('../img/fone.jpg') },
    { id: '4', nome: 'Tablet', descricao: 'Tablet para estudos e lazer', preco: 'R$ 1.800,00', imagem: require('../img/tablet.jpg') },
  ]);

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Image source={item.imagem} style={styles.imagem} />
      <Text style={styles.nome}>{item.nome}</Text>
      <Text style={styles.descricao}>{item.descricao}</Text>
      <Text style={styles.preco}>{item.preco}</Text>
      <Button
        title="Comprar"
        color="green"
        onPress={() => Alert.alert('Compra', `Você comprou: ${item.nome}`)}
      />
    </View>
  );

  return (
    <FlatList
      data={produtos}
      renderItem={renderItem}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.container}
      ListHeaderComponent={<Text style={styles.titulo}>Loja de Eletrônicos</Text>}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    padding:10,
    alignItems:'center'
  },
  titulo: {
    fontSize:22,
    fontWeight:'bold',
    marginVertical:15,
    textAlign:'center'
  },
  card: {
    backgroundColor:'#f5f5f5',
    padding:10,
    marginBottom:15,
    alignItems:'center',
    borderRadius:8,
    width:350
  },
  imagem: {
    width:300,
    height:250,
    marginBottom:10
  },
  nome: {
    fontSize:16,
    fontWeight:'bold'
  },
  descricao: {
    fontSize:14,
    fontStyle:'italic',
    marginBottom:5
  },
  preco: {
    fontSize:14,
    marginVertical:5
  }
});
