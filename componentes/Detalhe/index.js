import { View, Text, Image } from 'react-native';
import estilos from './estilos';

export default function Detalhe({ imageLinks, title, description }) {
  return (
    <View style={estilos.container}>
      <Image source={{ uri: imageLinks?.thumbnail }} style={estilos.img} />
      <Text style={estilos.title}>{title}</Text>
      <Text style={estilos.description}>{description}</Text>
    </View>
  )
}