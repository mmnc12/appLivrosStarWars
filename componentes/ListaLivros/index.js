import { View, Text, FlatList } from 'react-native';
import estilos from './estilos';
import Livro from "../Livro";
import Topo from '../Topo';
import Loading from '../Loading';
import { useNavigation } from '@react-navigation/native';

export default function ListaLivros({ carregaLivros }) {

  const navigation = useNavigation();
  const renderItem = ({ item }) => {
    const livro = item.volumeInfo;
    return (
      <Livro
        imageLinks={livro.imageLinks}
        pageCount={livro.pageCount}
        authors={livro.authors?.join(', ')}
        title={livro.title}
        description={livro.description}
        onPress={() => navigation.navigate('ListaDetalhe', { id: item.id })}
      />
    );
  };
  return (
    <>
      <Topo />
      <View style={estilos.container}>
        {
          carregaLivros && carregaLivros.length > 0 ? (
            <FlatList
              data={carregaLivros} // lista de dados
              renderItem={renderItem} // função que diz como renderizar cada item
              keyExtractor={(item) => item.id}
              numColumns={2}
              contentContainerStyle={estilos.listaLivrosContainer}
            />
          ) : (
            <Loading />
          )
        }
      </View>
    </>
  )
}