import React from 'react';
import { Text, View } from 'react-native';
import { Titulo, styles } from '../components/UI';

export default function Sobre() {
  return <View style={[styles.page, styles.center]}>
    <Text style={{ fontSize: 48, marginBottom: 14 }}>📚</Text>
    <Titulo subtitulo="Organização simples para uma rotina de estudos mais leve.">Sobre o Organiza Estudos</Titulo>
    <Text style={{ color: '#475569', fontSize: 16, lineHeight: 25 }}>
      O Organiza Estudos é um aplicativo de tema livre criado para ajudar estudantes a registrar e organizar suas tarefas.
      {'\n\n'}As contas são gerenciadas pelo Firebase Authentication e as tarefas e informações de perfil são armazenadas no Cloud Firestore.
      {'\n\n'}Projeto desenvolvido como atividade de Desenvolvimento para Dispositivos Móveis.
    </Text>
  </View>;
}
