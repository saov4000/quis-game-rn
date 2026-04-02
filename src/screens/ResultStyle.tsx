import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#141e30',
    justifyContent: 'center',
    alignItems: 'center'
  },
  title: { fontSize: 28, color: '#fff', marginBottom: 20 },
  box: {
    backgroundColor: '#243b55',
    padding: 30,
    borderRadius: 20,
    alignItems: 'center',
    marginBottom: 20
  },
  name: { fontSize: 20, color: '#fff' },
  score: { fontSize: 40, color: '#00ffcc', fontWeight: 'bold' },
  button: {
    backgroundColor: '#ff4757',
    padding: 15,
    borderRadius: 20
  },
  buttonText: { color: '#fff', fontWeight: 'bold' }
});

export default styles;