import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  const handleLogin = () => {
    if (email === 'aluno' && senha === '1234') {
      navigation.replace('Loja'); // Vai para a loja
    } else {
      Alert.alert('Erro', 'Usuário ou senha incorretos');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Login da Loja</Text>
      
      <TextInput
        style={styles.input}
        placeholder="Digite seu e-mail"
        value={email}
        onChangeText={setEmail}
      />

      <TextInput
        style={styles.input}
        placeholder="Digite sua senha"
        secureTextEntry
        value={senha}
        onChangeText={setSenha}
      />

      <Button title="Entrar" onPress={handleLogin} color="green" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex:1,
    justifyContent:'center',
    alignItems:'center',
    backgroundColor:'#f0f0f0',
    padding:20
  },
  titulo: {
    fontSize:22,
    fontWeight:'bold',
    marginBottom:20
  },
  input: {
    width:'90%',
    backgroundColor:'#fff',
    padding:10,
    borderRadius:8,
    marginBottom:15,
    borderWidth:1,
    borderColor:'#ccc'
  }
});
