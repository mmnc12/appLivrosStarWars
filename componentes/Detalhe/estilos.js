import { StyleSheet } from 'react-native';

const estilos = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 20,
    paddingHorizontal: 20,
  },
  img: {
    width: 200,
    height: 300,
    marginBottom: 20,
  },
  title: {
    color: '#ffffff',
    marginBottom: 20,
    fontWeight: 'bold',
    fontSize: 16,
    textAlign: 'justify',
  },
  description: {
    fontSize: 12,
    color: '#ffffff',
    textAlign: 'justify',
    lineHeight: 20,
  }
});

export default estilos;