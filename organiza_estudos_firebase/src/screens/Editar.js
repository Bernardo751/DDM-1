import React, { useState } from 'react';
import { Alert, View } from 'react-native';
import { updateProfile } from 'firebase/auth';
import { doc, updateDoc } from 'firebase/firestore';
import { auth, db } from '../firebase';
import { Botao, Campo, Titulo, styles } from '../components/UI';

export default function Editar({ navigation }) {
  const [nome, setNome] = useState(auth.currentUser?.displayName || '');
  const [carregando, setCarregando] = useState(false);

  async function salvar() {
    if (!nome.trim()) return Alert.alert('Atenção', 'Digite seu nome.');
    try {
      setCarregando(true);
      await updateProfile(auth.currentUser, { displayName: nome.trim() });
      await updateDoc(doc(db, 'usuarios', auth.currentUser.uid), { nome: nome.trim() });
      Alert.alert('Sucesso', 'Perfil atualizado!');
      navigation.goBack();
    } catch { Alert.alert('Erro', 'Não foi possível atualizar o perfil.'); }
    finally { setCarregando(false); }
  }

  return <View style={[styles.page, styles.center]}>
    <Titulo subtitulo="Altere como seu nome aparece no aplicativo.">Editar perfil</Titulo>
    <Campo label="Nome" value={nome} onChangeText={setNome} placeholder="Seu nome" />
    <Botao title={carregando ? 'Salvando...' : 'Salvar alterações'} onPress={salvar} disabled={carregando} />
  </View>;
}
