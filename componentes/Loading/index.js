import { Image } from 'react-native';
import loading from '../../assets/loading.gif';
// import laoding from '../../assets/Loading.mp4';
import estilos from './estilos';

export default function Loading() {
  return (
    <Image source={loading} style={estilos.loading} />
  )
}