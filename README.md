# Camiseta Duna | Página de produto em React

Uma vitrine interativa para explorar uma camiseta antes de adicioná-la aos favoritos. A galeria usa três enquadramentos da mesma foto para mostrar a peça inteira, a gola e a textura da malha.

**React · JavaScript · CSS · Vite**

## Experimente

1. Selecione **Gola** ou **Malha** e clique em **Ampliar**.
2. Feche a imagem com a tecla Esc e alterne entre os temas claro e escuro.
3. Adicione a peça aos favoritos e observe a mudança no botão. A seleção vale até recarregar a página.

## Decisões de implementação

Em [GaleriaProduto](src/pages/Home/Index.jsx), `useState` mantém a vista selecionada e `useRef` permite abrir o diálogo nativo do navegador. Cada vista tem um texto alternativo próprio. O atributo `aria-pressed` identifica a miniatura ativa.

A [folha de estilos](src/pages/Home/style.css) controla os enquadramentos da imagem a partir do atributo `data-vista`.

## Como executar

Com Node.js 22.12 ou superior da série 22 e npm instalados, execute no terminal

```bash
git clone https://github.com/conradothalles/layout-favorito.git
cd layout-favorito
npm ci
npm run dev
```

Abra o endereço indicado pelo Vite. Use `npm run lint` para verificar o código e `npm run build` para gerar a versão de produção em `dist/`.

---

[Thalles](https://github.com/conradothalles) · [LinkedIn](https://www.linkedin.com/in/thallesconradopaesleme/)
