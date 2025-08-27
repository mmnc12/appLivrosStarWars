import { useState, useEffect } from 'react';

import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import ListaLivros from './componentes/ListaLivros';
import ListaDetalhe from './componentes/ListaDetalhe';
import { servico_carregaLivros } from './servico/carregaLivros';

const Stack = createNativeStackNavigator();

export default function App() {

  const [carregaLivros, setCarregaLivros] = useState([]);
  const [isLoading, setIsLoading ] = useState(false);

  useEffect(retornaCarregaLivros, []);

  function retornaCarregaLivros() {
    servico_carregaLivros(setCarregaLivros, setIsLoading)
  }
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false}}>
        <Stack.Screen name='ListaLivros'>
          {() => <ListaLivros carregaLivros={carregaLivros} />}
        </Stack.Screen>
        
        <Stack.Screen name='ListaDetalhe'
        component={ListaDetalhe} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
