import React from 'react';
import { Text, View } from 'react-native';
import { auth } from '../firebase';
import { Botao, Titulo, styles } from '../components/UI';

export default function Perfil({ navigation }) {
  const user = auth.currentUser;
  return <View style={[styles.page, styles.center]}>
    <Text style={{ fontSize: 48, marginBottom: 14 }}>👤</Text>
    <Titulo subtitulo="Confira as informações da sua conta.">Meu perfil</Titulo>
    <Text style={{ color: '#64748B', marginBottom: 5 }}>Nome</Text>
    <Text style={{ color: '#101827', fontSize: 18, fontWeight: '700', marginBottom: 18 }}>{user?.displayName || 'Não informado'}</Text>
    <Text style={{ color: '#64748B', marginBottom: 5 }}>E-mail</Text>
    <Text style={{ color: '#101827', fontSize: 18, fontWeight: '700', marginBottom: 24 }}>{user?.email}</Text>
    <Botao title="Editar perfil" onPress={() => navigation.navigate('Editar')} />
  </View>;
}
