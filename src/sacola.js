import { createContext } from 'react'
export const Contexto = createContext(null)
export const tamanhos = ['P', 'M', 'G', 'GG']
export const inicial = { itens: [], favoritos: [] }
export function reduzir(estado, { tipo, id, tamanho, delta }) {
  const { itens, favoritos } = estado
  if (tipo === 'favorito')
    return {
      ...estado,
      favoritos: favoritos.includes(id)
        ? favoritos.filter((f) => f !== id)
        : [...favoritos, id],
    }
  if (tipo === 'finalizar') return { ...estado, itens: [] }
  if (tipo !== 'quantidade' || !tamanhos.includes(tamanho)) return estado
  const item = itens.find((x) => x.id === id && x.tamanho === tamanho)
  if (!item)
    return delta > 0
      ? { ...estado, itens: [...itens, { id, tamanho, qtd: delta }] }
      : estado
  return {
    ...estado,
    itens: itens
      .map((x) => (x === item ? { ...x, qtd: x.qtd + delta } : x))
      .filter((x) => x.qtd > 0),
  }
}
export function restaurar(produtos) {
  try {
    const salvo = JSON.parse(localStorage.getItem('ordanoc-v1'))
    const existe = (id) => produtos.some((p) => p.id === id)
    return {
      favoritos: salvo.favoritos.filter(existe),
      itens: salvo.itens.filter(
        (i) =>
          existe(i.id) &&
          tamanhos.includes(i.tamanho) &&
          Number.isSafeInteger(i.qtd) &&
          i.qtd > 0,
      ),
    }
  } catch {
    return inicial
  }
}
export const reais = (centavos) =>
  (centavos / 100).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  })
