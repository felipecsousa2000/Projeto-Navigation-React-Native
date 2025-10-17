import React from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';

export default function ProdutoItem({
  nome,
  preco,
  tamanhoFonte,
  modoEscuro,
  favorito,
  onFavoritar,
}) {
  return (
    <View style={[styles.card, modoEscuro ? styles.darkCard : styles.lightCard]}>
      <Text
        style={[
          styles.nome,
          { fontSize: tamanhoFonte, color: modoEscuro ? '#fff' : '#000' },
        ]}
      >
        {nome}
      </Text>
      <Text
        style={[
          styles.preco,
          { fontSize: Math.max(12, tamanhoFonte - 2), color: modoEscuro ? '#ccc' : '#333' },
        ]}
      >
        R$ {preco.toFixed(2)}
      </Text>

      <Button
        title={favorito ? 'Remover dos Favoritos' : 'Favoritar'}
        onPress={onFavoritar}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 15,
    marginVertical: 8,
    borderRadius: 10,
  },
  lightCard: {
    backgroundColor: '#f0f0f0',
  },
  darkCard: {
    backgroundColor: '#333',
  },
  nome: {
    fontWeight: 'bold',
  },
  preco: {
    marginVertical: 5,
  },
});
