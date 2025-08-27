import { useState, useEffect } from 'react';
import { View, ScrollView } from 'react-native';
import estilos from './estilos';
import Detalhe from '../Detalhe';
import Topo from '../Topo';

import Loading from '../Loading';
import { limparDescricao } from '../../servico/limparDescricao';
import { servico_carregaDetalheLivro } from '../../servico/carregaLivros';

export default function ListaDetalhe({ route }) {
  const { id } = route.params;
  const [livro, setLivro] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    servico_carregaDetalheLivro(id, setLivro, setIsLoading);
  }, []);

  // if (isLoading) {
  //   return <Loading />;
  // }

  return (
    <>
      <Topo />
      <View style={estilos.container}>
        {
          isLoading ? <Loading />
            :
            <ScrollView>
              <Detalhe
                imageLinks={livro.volumeInfo.imageLinks}
                title={livro.volumeInfo.title}
                description={limparDescricao(livro.volumeInfo.description)}
              />
            </ScrollView>
        }
      </View>
    </>
  );
}