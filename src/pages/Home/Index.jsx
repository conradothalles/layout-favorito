import { useRef, useState } from 'react'
import './style.css'

export default function GaleriaProduto({ foto, nome }) {
  const vistasProduto = ['Peça inteira', 'Gola', 'Tecido'].map((titulo, i) => ({
    id: ['inteira', 'gola', 'malha'][i],
    nome: titulo,
    descricao: nome + ' — ' + titulo,
  }))
  const [vistaAtual, setVistaAtual] = useState(vistasProduto[0])
  const ampliacao = useRef(null)

  return (
    <section className="galeria-produto" aria-label={nome}>
      <div className="moldura-produto" data-vista={vistaAtual.id}>
        <img
          className="foto-produto"
          src={foto}
          alt={vistaAtual.descricao}
          width="1254"
          height="1254"
        />
        <button
          className="ampliar-produto"
          type="button"
          aria-haspopup="dialog"
          onClick={() => ampliacao.current.showModal()}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          >
            <path d="M9 4H4v5m11-5h5v5m-5 11h5v-5M9 20H4v-5" />
          </svg>
          Ampliar
        </button>
      </div>

      <div
        className="vistas-produto"
        role="group"
        aria-label="Detalhes da camiseta"
      >
        {vistasProduto.map((vista) => (
          <button
            className="vista-produto"
            key={vista.id}
            type="button"
            aria-pressed={vistaAtual.id === vista.id}
            onClick={() => setVistaAtual(vista)}
          >
            <span
              className="miniatura-produto moldura-produto"
              data-vista={vista.id}
              aria-hidden="true"
            >
              <img
                className="foto-produto"
                src={foto}
                alt=""
                width="1254"
                height="1254"
              />
            </span>
            {vista.nome}
          </button>
        ))}
      </div>

      <dialog
        className="ampliacao-produto"
        ref={ampliacao}
        aria-labelledby="titulo-ampliacao"
      >
        <div className="cabecalho-ampliacao">
          <h2 id="titulo-ampliacao">{vistaAtual.nome}</h2>
          <form method="dialog">
            <button
              className="fechar-ampliacao"
              type="submit"
              aria-label="Fechar imagem ampliada"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
              >
                <path d="m6 6 12 12M18 6 6 18" />
              </svg>
            </button>
          </form>
        </div>
        <div className="moldura-produto" data-vista={vistaAtual.id}>
          <img
            className="foto-produto"
            src={foto}
            alt={vistaAtual.descricao}
            width="1254"
            height="1254"
          />
        </div>
      </dialog>
    </section>
  )
}
