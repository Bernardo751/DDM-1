import React from 'react';
import { Text, TextInput, TouchableOpacity, View, StyleSheet } from 'react-native';

export function Campo({ label, ...props }) {
  return <View style={styles.field}>
    {!!label && <Text style={styles.label}>{label}</Text>}
    <TextInput placeholderTextColor="#8993A4" style={styles.input} {...props} />
  </View>;
}

export function Botao({ title, onPress, secondary = false, disabled = false }) {
  return <TouchableOpacity disabled={disabled} onPress={onPress}
    style={[styles.button, secondary && styles.secondary, disabled && { opacity: 0.55 }]}>
    <Text style={[styles.buttonText, secondary && styles.secondaryText]}>{title}</Text>
  </TouchableOpacity>;
}

export function Titulo({ children, subtitulo }) {
  return <View style={{ marginBottom: 22 }}>
    <Text style={styles.title}>{children}</Text>
    {!!subtitulo && <Text style={styles.subtitle}>{subtitulo}</Text>}
  </View>;
}

export const styles = StyleSheet.create({
  page: { flex: 1, padding: 22, backgroundColor: '#F3F6FA' },
  center: { flexGrow: 1, justifyContent: 'center' },
  title: { fontSize: 27, fontWeight: '800', color: '#101827', marginBottom: 6 },
  subtitle: { color: '#64748B', fontSize: 15, lineHeight: 22 },
  field: { marginBottom: 15 },
  label: { color: '#344256', fontWeight: '700', marginBottom: 7 },
  input: { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#DCE3EC', borderRadius: 12, paddingHorizontal: 15, paddingVertical: 13, color: '#101827', fontSize: 16 },
  button: { backgroundColor: '#0F766E', padding: 15, borderRadius: 12, alignItems: 'center', marginTop: 8 },
  buttonText: { color: '#FFFFFF', fontWeight: '800', fontSize: 16 },
  secondary: { backgroundColor: '#DDF5F1' },
  secondaryText: { color: '#0F766E' }
});
