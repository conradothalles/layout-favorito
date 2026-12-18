import { useRef, useState } from 'react'
import camisetaDuna from '../../assets/camiseta-duna.jpg'
import './style.css'

const vistasProduto = [
  {
    id: 'inteira',
    nome: 'Peça inteira',
    descricao: 'Camiseta terracota de mangas curtas e gola redonda sobre fundo cor de areia',
  },
  {
    id: 'gola',
    nome: 'Gola',
    descricao: 'Detalhe da gola redonda canelada da camiseta terracota',
  },
  {
    id: 'malha',
    nome: 'Malha',
    descricao: 'Detalhe da textura do algodão e da costura da barra da camiseta terracota',
  },
]

function GaleriaProduto() {
  const [vistaAtual, setVistaAtual] = useState(vistasProduto[0])
  const ampliacao = useRef(null)

  return (
    <section className="galeria-produto" aria-label="Fotos da Camiseta Duna">
      <div className="moldura-produto" data-vista={vistaAtual.id}>
        <img className="foto-produto" src={camisetaDuna} alt={vistaAtual.descricao} width="1254" height="1254" />
        <button
          className="ampliar-produto"
          type="button"
          aria-haspopup="dialog"
          onClick={() => ampliacao.current.showModal()}
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
            <path d="M9 4H4v5m11-5h5v5m-5 11h5v-5M9 20H4v-5" />
          </svg>
          Ampliar
        </button>
      </div>

      <div className="vistas-produto" role="group" aria-label="Detalhes da camiseta">
        {vistasProduto.map((vista) => (
          <button
            className="vista-produto"
            key={vista.id}
            type="button"
            aria-pressed={vistaAtual.id === vista.id}
            onClick={() => setVistaAtual(vista)}
          >
            <span className="miniatura-produto moldura-produto" data-vista={vista.id} aria-hidden="true">
              <img className="foto-produto" src={camisetaDuna} alt="" width="1254" height="1254" />
            </span>
            {vista.nome}
          </button>
        ))}
      </div>

      <dialog className="ampliacao-produto" ref={ampliacao} aria-labelledby="titulo-ampliacao">
        <div className="cabecalho-ampliacao">
          <h2 id="titulo-ampliacao">{vistaAtual.nome}</h2>
          <form method="dialog">
            <button className="fechar-ampliacao" type="submit" aria-label="Fechar imagem ampliada">
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
                <path d="m6 6 12 12M18 6 6 18" />
              </svg>
            </button>
          </form>
        </div>
        <div className="moldura-produto" data-vista={vistaAtual.id}>
          <img className="foto-produto" src={camisetaDuna} alt={vistaAtual.descricao} width="1254" height="1254" />
        </div>
      </dialog>
    </section>
  )
}

function Produto() {
  const [favoritado, setFavoritado] = useState(false)
  const [modoEscuro, setModoEscuro] = useState(
    () => typeof document !== 'undefined' && document.documentElement.dataset.tema === 'escuro',
  )

  function alternarTema() {
    const tema = modoEscuro ? 'claro' : 'escuro'

    document.documentElement.dataset.tema = tema
    setModoEscuro(!modoEscuro)

    try {
      localStorage.setItem('tema-produto', tema)
    } catch {
      // A troca de tema continua disponível nesta visita.
    }
  }

  return (
    <div className="pagina-produto">
      <header className="cabecalho-produto">
        <span className="marca-produto">Ordanoc<span>.</span></span>
        <div className="acoes-cabecalho">
          <span className="aviso-produto">Produto fictício</span>
          <button
            className="botao-tema"
            type="button"
            aria-label="Modo escuro"
            aria-pressed={modoEscuro}
            title={modoEscuro ? 'Ativar modo claro' : 'Ativar modo escuro'}
            onClick={alternarTema}
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
              {modoEscuro ? (
                <>
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M19 5l-1.5 1.5m-11 11L5 19" />
                </>
              ) : (
                <path d="M20.8 14.5A8.7 8.7 0 0 1 9.5 3.2a9 9 0 1 0 11.3 11.3Z" />
              )}
            </svg>
          </button>
        </div>
      </header>

      <main className="produto" aria-labelledby="nome-produto">
        <GaleriaProduto />

        <div className="informacoes-produto">
          <p className="categoria-produto">Camisetas</p>
          <h1 id="nome-produto">Camiseta <em>Duna</em></h1>
          <p className="preco-produto">R$ 89,90</p>
          <p className="descricao-produto">
            Camiseta de algodão encorpado com caimento amplo, ombros deslocados e gola canelada.
          </p>

          <dl className="detalhes-produto">
            <div>
              <dt>Cor</dt>
              <dd><span className="amostra-cor" aria-hidden="true" />Terracota</dd>
            </div>
            <div>
              <dt>Composição</dt>
              <dd>100% algodão</dd>
            </div>
          </dl>

          <button
            className="botao-favorito"
            type="button"
            data-favoritado={favoritado}
            onClick={() => setFavoritado(!favoritado)}
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round">
              <path d="M12 20.5 4.7 13.2a4.7 4.7 0 0 1 6.7-6.7l.6.6.6-.6a4.7 4.7 0 0 1 6.7 6.7Z" />
            </svg>
            {favoritado ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
          </button>
        </div>
      </main>
    </div>
  )
}

export default Produto
