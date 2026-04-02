import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20, backgroundColor: '#0f2027' },
  question: {
    fontSize: 24,
    color: '#fff',
    textAlign: 'center',
    marginBottom: 30
  },
  card: {
    backgroundColor: '#203a43',
    padding: 20,
    borderRadius: 20,
    marginBottom: 15,
    elevation: 4
  },
  cardText: { color: '#fff', fontSize: 18 }
});

export default styles;