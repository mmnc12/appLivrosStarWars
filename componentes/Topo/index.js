import { View, Image } from 'react-native';
import logo from '../../assets/logo.png';
import estilos from './estilos';

export default function Topo() {
  return (
    <View style={estilos.container}>
      <Image source={logo} style={estilos.logo} resizeMode="contain" />
    </View>
  )
}