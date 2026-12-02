import React, { useState } from 'react';
import { Alert, View } from 'react-native';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { auth, db } from '../firebase';
import { Botao, Campo, Titulo, styles } from '../components/UI';

export default function Cadastro() {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [carregando, setCarregando] = useState(false);

  async function cadastrar() {
    if (!nome.trim() || !email.trim() || senha.length < 6) {
      return Alert.alert('Atenção', 'Informe nome, e-mail e senha com pelo menos 6 caracteres.');
    }
    try {
      setCarregando(true);
      const cred = await createUserWithEmailAndPassword(auth, email.trim(), senha);
      await updateProfile(cred.user, { displayName: nome.trim() });
      await setDoc(doc(db, 'usuarios', cred.user.uid), {
        nome: nome.trim(), email: email.trim(), criadoEm: new Date().toISOString()
      });
    } catch (e) {
      Alert.alert('Erro no cadastro', e.code === 'auth/email-already-in-use' ? 'Este e-mail já está cadastrado.' : 'Verifique os dados e tente novamente.');
    } finally { setCarregando(false); }
  }

  return <View style={[styles.page, styles.center]}>
    <Titulo subtitulo="Crie sua conta para salvar seus estudos na nuvem.">Vamos começar!</Titulo>
    <Campo label="Nome" value={nome} onChangeText={setNome} placeholder="Seu nome" />
    <Campo label="E-mail" value={email} onChangeText={setEmail} placeholder="seuemail@email.com" keyboardType="email-address" autoCapitalize="none" />
    <Campo label="Senha (mínimo 6 caracteres)" value={senha} onChangeText={setSenha} placeholder="Crie uma senha" secureTextEntry />
    <Botao title={carregando ? 'Criando...' : 'Cadastrar'} onPress={cadastrar} disabled={carregando} />
  </View>;
}
