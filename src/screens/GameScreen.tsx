import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import styles from './GameStyle';

export default function GameScreen({ route, navigation }:any) {
  const { nome } = route.params;
  const [pontos, setPontos] = useState(0);

  const responder = (correta:boolean) => {
    let novosPontos = pontos;
    if (correta) novosPontos += 10;

    navigation.navigate('Result', { nome, pontos: novosPontos });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.question}>🌎 Qual a capital do Brasil?</Text>

      {['São Paulo', 'Rio de Janeiro', 'Brasília'].map((opcao, index) => (
        <TouchableOpacity
          key={index}
          style={styles.card}
          onPress={() => responder(opcao === 'Brasília')}
        >
          <Text style={styles.cardText}>{opcao}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

