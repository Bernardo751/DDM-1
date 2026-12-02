import React, { useState } from 'react';
import { Alert, Text, View } from 'react-native';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebase';
import { Botao, Campo, Titulo, styles } from '../components/UI';

export default function Login({ navigation }) {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [carregando, setCarregando] = useState(false);

  async function entrar() {
    if (!email.trim() || !senha) return Alert.alert('Atenção', 'Preencha e-mail e senha.');
    try {
      setCarregando(true);
      await signInWithEmailAndPassword(auth, email.trim(), senha);
    } catch (e) {
      Alert.alert('Não foi possível entrar', 'Confira seu e-mail e senha.');
    } finally { setCarregando(false); }
  }

  return <View style={[styles.page, styles.center]}>
    <Text style={{ fontSize: 42, marginBottom: 12 }}>📚</Text>
    <Titulo subtitulo="Seu espaço para organizar tarefas, matérias e rotina.">Organiza Estudos</Titulo>
    <Campo label="E-mail" value={email} onChangeText={setEmail} placeholder="seuemail@email.com" keyboardType="email-address" autoCapitalize="none" />
    <Campo label="Senha" value={senha} onChangeText={setSenha} placeholder="Sua senha" secureTextEntry />
    <Botao title={carregando ? 'Entrando...' : 'Entrar'} onPress={entrar} disabled={carregando} />
    <Botao title="Criar uma conta" secondary onPress={() => navigation.navigate('Cadastro')} />
  </View>;
}
