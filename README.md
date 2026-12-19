# Ordanoc · Coleção Terra

Loja fictícia em React que evoluiu da página de produto da Camiseta Duna. O catálogo reúne cinco variações de duas peças em tons naturais.

[**Visitar a loja na Vercel ↗**](https://ordanoc-colecao-terra.vercel.app/)

[![Catálogo da coleção Terra](docs/colecao.webp)](https://ordanoc-colecao-terra.vercel.app/)

## Experimente

1. Busque por `cafe` para encontrar a camisa Café ou filtre a coleção por categoria.
2. Salve uma peça pelo coração. Abra o produto para explorar a gola e o tecido com zoom.
3. Escolha a cor e o tamanho. Adicione duas variações à sacola e altere as quantidades.
4. Recarregue a página para conferir os favoritos, a sacola e o tema.
5. Finalize a simulação com dados fictícios. O formulário não envia nem armazena seus dados. Não há pagamento, envio ou reserva de estoque.

## Como executar

Use Node.js 22.22.2+ da série 22 ou Node.js 24.15+ da série 24 e npm. Na raiz do projeto, execute

```bash
npm ci
npm run dev
```

Abra a URL indicada pelo Vite. Use `npm test` para rodar Vitest e Testing Library, `npm run lint` para analisar o código e `npm run build` seguido de `npm run preview` para conferir a versão de produção.

## Publicação automática

O projeto `ordanoc-colecao-terra` na Vercel acompanha este repositório no GitHub. Para testar uma mudança, envie uma branch de trabalho e confira a prévia da Vercel antes de integrar a alteração à `main`.

Quando a mudança chega à `main`, a Vercel inicia uma compilação de produção com Vite. Se a publicação for concluída com sucesso, a [loja](https://ordanoc-colecao-terra.vercel.app/) passa a exibir a nova versão no mesmo endereço.

## Como funciona

- [Loja](src/Loja.jsx) usa React Router com rotas por hash. A busca e a categoria ficam na URL. O catálogo vem de [um JSON local](public/catalogo.json) carregado com Fetch.
- [Sacola](src/sacola.js) combina Context e useReducer. Cada linha é identificada pela variação de cor e pelo tamanho. Os preços são calculados em centavos. O localStorage mantém os dados apenas no navegador.
- [Galeria](src/pages/Home/Index.jsx) usa enquadramentos da foto com CSS, estado React e um diálogo nativo para ampliação.
- [Testes](src/Loja.test.jsx) cobrem a busca sem acentos, favoritos e regras de atualização da sacola.

A foto original da Camiseta Duna foi mantida. A campanha e as demais variações usam imagens geradas por IA.

[Thalles Conrado](https://github.com/conradothalles) · [LinkedIn](https://www.linkedin.com/in/thallesconradopaesleme/)
