import React, { useEffect, useState } from 'react';
import { Alert, FlatList, Text, TouchableOpacity, View } from 'react-native';
import { addDoc, collection, deleteDoc, doc, onSnapshot, orderBy, query } from 'firebase/firestore';
import { signOut } from 'firebase/auth';
import { auth, db } from '../firebase';
import { Botao, Campo, Titulo, styles } from '../components/UI';

export default function Home({ navigation }) {
  const [tarefas, setTarefas] = useState([]);
  const [texto, setTexto] = useState('');

  useEffect(() => {
    const q = query(collection(db, 'usuarios', auth.currentUser.uid, 'tarefas'), orderBy('criadoEm', 'desc'));
    return onSnapshot(q, snap => setTarefas(snap.docs.map(d => ({ id: d.id, ...d.data() }))),
      () => Alert.alert('Firebase', 'Não foi possível carregar as tarefas.'));
  }, []);

  async function adicionar() {
    if (!texto.trim()) return Alert.alert('Atenção', 'Digite uma tarefa.');
    try {
      await addDoc(collection(db, 'usuarios', auth.currentUser.uid, 'tarefas'), {
        titulo: texto.trim(), criadoEm: Date.now()
      });
      setTexto('');
    } catch { Alert.alert('Erro', 'Não foi possível salvar a tarefa.'); }
  }

  function remover(id) {
    Alert.alert('Excluir tarefa', 'Deseja excluir esta tarefa?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Excluir', style: 'destructive', onPress: () => deleteDoc(doc(db, 'usuarios', auth.currentUser.uid, 'tarefas', id)) }
    ]);
  }

  return <View style={styles.page}>
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
      <View style={{ flex: 1 }}>
        <Text style={{ color: '#64748B' }}>Olá,</Text>
        <Text style={{ fontSize: 22, fontWeight: '800', color: '#101827' }}>{auth.currentUser?.displayName || 'Estudante'} 👋</Text>
      </View>
      <TouchableOpacity onPress={() => navigation.navigate('Perfil')}><Text style={{ color: '#0F766E', fontWeight: '800' }}>Meu perfil</Text></TouchableOpacity>
    </View>
    <Titulo subtitulo="Anote o que você precisa estudar ou fazer.">Minhas tarefas</Titulo>
    <Campo label="Nova tarefa" value={texto} onChangeText={setTexto} placeholder="Ex.: estudar matemática" />
    <Botao title="Adicionar tarefa" onPress={adicionar} />
    <Text style={{ color: '#64748B', marginTop: 24, marginBottom: 10, fontWeight: '700' }}>{tarefas.length} tarefa(s) cadastrada(s)</Text>
    <FlatList data={tarefas} keyExtractor={item => item.id} ListEmptyComponent={<Text style={{ color: '#64748B', marginTop: 15 }}>Nenhuma tarefa por enquanto. Adicione a primeira!</Text>}
      renderItem={({ item }) => <View style={{ backgroundColor: '#FFFFFF', padding: 15, borderRadius: 12, marginBottom: 10, flexDirection: 'row', alignItems: 'center' }}>
        <Text style={{ flex: 1, color: '#1E293B', fontSize: 15 }}>{item.titulo}</Text>
        <TouchableOpacity onPress={() => remover(item.id)}><Text style={{ color: '#DC2626', fontWeight: '700' }}>Excluir</Text></TouchableOpacity>
      </View>} />
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 12 }}>
      <Botao title="Perfil" secondary onPress={() => navigation.navigate('Perfil')} />
      <Botao title="Sobre" secondary onPress={() => navigation.navigate('Sobre')} />
      <Botao title="Sair" onPress={() => signOut(auth)} />
    </View>
  </View>;
}
