import React, { useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './src/firebase';
import Login from './src/screens/Login';
import Cadastro from './src/screens/Cadastro';
import Home from './src/screens/Home';
import Perfil from './src/screens/Perfil';
import Editar from './src/screens/Editar';
import Sobre from './src/screens/Sobre';

const Stack = createNativeStackNavigator();

export default function App() {
  const [usuario, setUsuario] = useState(undefined);

  useEffect(() => onAuthStateChanged(auth, setUsuario), []);

  if (usuario === undefined) {
    return <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#101827' }}>
      <ActivityIndicator size="large" color="#5EEAD4" />
    </View>;
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{
        headerStyle: { backgroundColor: '#101827' },
        headerTintColor: '#FFFFFF',
        headerTitleStyle: { fontWeight: 'bold' },
        contentStyle: { backgroundColor: '#F3F6FA' }
      }}>
        {usuario ? (
          <>
            <Stack.Screen name="Home" component={Home} options={{ title: 'Organiza Estudos' }} />
            <Stack.Screen name="Perfil" component={Perfil} options={{ title: 'Meu perfil' }} />
            <Stack.Screen name="Editar" component={Editar} options={{ title: 'Editar perfil' }} />
            <Stack.Screen name="Sobre" component={Sobre} options={{ title: 'Sobre o aplicativo' }} />
          </>
        ) : (
          <>
            <Stack.Screen name="Login" component={Login} options={{ headerShown: false }} />
            <Stack.Screen name="Cadastro" component={Cadastro} options={{ title: 'Criar conta' }} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
