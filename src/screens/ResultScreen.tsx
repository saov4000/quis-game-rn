import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import styles from './ResultStyle';

export default function ResultScreen({ route, navigation }:any) {
  const { nome, pontos } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🏆 RESULTADO</Text>

      <View style={styles.box}>
        <Text style={styles.name}>{nome}</Text>
        <Text style={styles.score}>{pontos} pts</Text>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('Home')}
      >
        <Text style={styles.buttonText}>JOGAR NOVAMENTE</Text>
      </TouchableOpacity>
    </View>
  );
}

