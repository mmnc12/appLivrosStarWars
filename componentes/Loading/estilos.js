import { StyleSheet, Dimensions } from 'react-native';


const LarguraTela = Dimensions.get('window').width;
const AlturaTela = Dimensions.get('window').height;

const estilos = StyleSheet.create({
  Loading: {
    position: 'absolute',
    top: (AlturaTela / 2) - 60,
    left: (LarguraTela / 2) - 60,
    width: 120,
    height: 120,
  }
});

export default estilos;
