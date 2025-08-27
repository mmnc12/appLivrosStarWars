export function limparDescricao(texto) {
  if (!texto) return 'Descrição não disponível.';
  return texto.replace(/<\/?[^>]+(>|$)/g, ""); // remove HTML se existir
}
