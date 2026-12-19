// @vitest-environment jsdom
import { it, expect, vi, afterEach } from 'vitest'
import { render, screen, fireEvent, cleanup } from '@testing-library/react'
import Loja from './Loja'
import { inicial, reduzir, restaurar } from './sacola'
import { readFileSync } from 'node:fs'
const catalogo = readFileSync('public/catalogo.json', 'utf8')

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  localStorage.clear()
})
it('agrupa somente a mesma peça, cor e tamanho e remove ao zerar', () => {
  const adicionar = { tipo: 'quantidade', id: 'duna', tamanho: 'M', delta: 1 }
  const a = [
    adicionar,
    adicionar,
    { ...adicionar, id: 'oliva' },
    { ...adicionar, tamanho: 'G' },
  ].reduce(reduzir, inicial)
  expect(a.itens.map((i) => i.qtd)).toEqual([2, 1, 1])
  expect(reduzir(a, { ...adicionar, delta: -2 }).itens).toHaveLength(2)
  expect(inicial.itens).toHaveLength(0)
})
it('preserva favoritos após o checkout e ignora dados locais inválidos', () => {
  const a = reduzir(inicial, { tipo: 'favorito', id: 'duna' })
  expect(reduzir({ ...a, itens: [{}] }, { tipo: 'finalizar' })).toEqual(a)
  localStorage.setItem('ordanoc-v1', '{')
  expect(restaurar([])).toEqual(inicial)
})
it('busca sem acentos e salva a cor selecionada', async () => {
  vi.stubGlobal('scrollTo', vi.fn())
  vi.stubGlobal(
    'fetch',
    vi.fn(async () => ({ ok: true, json: async () => JSON.parse(catalogo) })),
  )
  render(<Loja />)
  fireEvent.change(await screen.findByRole('searchbox'), {
    target: { value: 'cafe' },
  })
  expect(screen.getAllByRole('article')).toHaveLength(1)
  fireEvent.click(
    screen.getByRole('button', { name: /Favoritar Camisa Brisa/ }),
  )
  expect(restaurar(JSON.parse(catalogo)).favoritos).toEqual(['cafe'])
})
