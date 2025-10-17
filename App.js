import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from './src/screens/LoginScreen';
import LojaScreen from './src/screens/LojaScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        {/* Tela de login */}
        <Stack.Screen 
          name="Login" 
          component={LoginScreen} 
          options={{ headerShown: false }} 
        />

        {/* Tela da loja */}
        <Stack.Screen 
          name="Loja" 
          component={LojaScreen} 
          options={{ title: 'Loja de Eletrônicos' }} 
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
