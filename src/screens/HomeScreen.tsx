import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import styles from './HomeStyle';

export default function HomeScreen({ navigation }:any) {
  const [nome, setNome] = useState('');

  return (
    <LinearGradient colors={['#1f1c2c', '#928dab']} style={styles.container}>
      <Text style={styles.title}>🎮 QUIZ GAME</Text>

      <TextInput
        placeholder="Digite seu nome"
        placeholderTextColor="#ccc"
        value={nome}
        onChangeText={setNome}
        style={styles.input}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('Game', { nome })}
      >
        <Text style={styles.buttonText}>JOGAR</Text>
      </TouchableOpacity>
    </LinearGradient>
  );
}

