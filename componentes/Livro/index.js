import { View, Text, Image, TouchableOpacity } from 'react-native';
import estilos from './estilos';
  export default function Livro({imageLinks, pageCount, authors, title, onPress}) {
  return (
    <TouchableOpacity style={estilos.container} onPress={onPress}>
      <View style={estilos.imgWrapper}>
        <Image source={{ uri: imageLinks?.thumbnail }} style={estilos.img} />
        <View style={estilos.pageCount_authors}>
          <Text style={estilos.texto}>Página: {pageCount}</Text>
          <Text style={estilos.texto}>Autor: {authors}</Text>
        </View>
      </View>
      <Text style={estilos.titulo}>{title}</Text>
    </TouchableOpacity>
  )
}

