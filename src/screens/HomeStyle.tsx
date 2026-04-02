import {StyleSheet} from  'react-native';

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 32, color: '#fff', fontWeight: 'bold', marginBottom: 30 },
  input: {
    width: '80%',
    backgroundColor: 'rgba(255,255,255,0.2)',
    padding: 15,
    borderRadius: 15,
    color: '#fff',
    marginBottom: 20
  },
  button: {
    backgroundColor: '#ff4757',
    padding: 15,
    borderRadius: 20,
    elevation: 5
  },
  buttonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' }
});

export default styles;