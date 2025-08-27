import axios from 'axios';
import { trataErro } from './trataErros';


export function servico_carregaLivros(setCarregaLivros, setIsLoading) {
  setIsLoading(true);

  axios.get("https://www.googleapis.com/books/v1/volumes/", {
    params: {
      q: "intitle:star wars",
      fields: "items(id,volumeInfo(title,authors,pageCount,description,imageLinks(thumbnail)))",
      maxResults: 20,
      langRestrict: "pt",
    }
  }).then((response) => {
    setCarregaLivros(response.data.items),
      setIsLoading(false)
  }).catch((error) => {
    setIsLoading(false);
    trataErro(error)
  })
}

export function servico_carregaDetalheLivro(id, setCarregaDetalheLivro, setIsLoading) {
  setIsLoading(true)

  axios.get(`https://www.googleapis.com/books/v1/volumes/${id}`)
    .then((response) => {
      setCarregaDetalheLivro(response.data);
      setIsLoading(false);
    }).catch((error) => {
      setIsLoading(false);
      trataErro(error)
    })
}