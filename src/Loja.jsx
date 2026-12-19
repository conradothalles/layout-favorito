import { useState, useEffect, useReducer, useContext } from 'react'
import {
  HashRouter,
  Routes,
  Route,
  Link,
  NavLink,
  useNavigate,
  useLocation,
  useSearchParams,
  useParams,
} from 'react-router-dom'
import {
  Heart,
  ShoppingBag,
  Sun,
  Moon,
  Search,
  ArrowLeft,
  Minus,
  Plus,
  Trash2,
  Check,
} from 'lucide-react'
import GaleriaProduto from './pages/Home/Index'
import { Contexto, reduzir, restaurar, tamanhos, reais } from './sacola'
import './loja.css'

const foto = (p) => './fotos/' + p.foto
const nome = (p) => p.tipo + ' ' + p.modelo + ' · ' + p.cor
const normalizar = (s) =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()

export default function Loja() {
  const [dados, setDados] = useState(null)
  useEffect(() => {
    const controle = new AbortController()
    fetch('./catalogo.json', { signal: controle.signal })
      .then((r) => {
        if (!r.ok) throw Error()
        return r.json()
      })
      .then(setDados)
      .catch(() => {
        if (!controle.signal.aborted) setDados(false)
      })
    return () => controle.abort()
  }, [])
  if (!dados)
    return (
      <p role="status" className="vazio">
        {dados === false ? (
          <button onClick={() => location.reload()}>
            Falha no catálogo. Tentar novamente
          </button>
        ) : (
          'Carregando coleção…'
        )}
      </p>
    )
  return (
    <HashRouter>
      <Vitrine produtos={dados} />
    </HashRouter>
  )
}

function Vitrine({ produtos }) {
  const [estado, dispatch] = useReducer(reduzir, produtos, restaurar)
  const [escuro, setEscuro] = useState(
    () => document.documentElement.dataset.tema === 'escuro',
  )
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  useEffect(() => {
    const tema = escuro ? 'escuro' : 'claro'
    document.documentElement.dataset.tema = tema
    try {
      localStorage.setItem('tema-produto', tema)
      localStorage.setItem('ordanoc-v1', JSON.stringify(estado))
    } catch {
      /* Mantém o estado em memória. */
    }
  }, [estado, escuro])
  const total = estado.itens.reduce((s, i) => s + i.qtd, 0)
  return (
    <Contexto.Provider value={{ produtos, ...estado, dispatch }}>
      <div className="pagina-produto">
        <header className="cabecalho-produto">
          <Link to="/" className="marca-produto">
            Ordanoc<span>.</span>
          </Link>
          <nav>
            <button
              aria-label={escuro ? 'Modo claro' : 'Modo escuro'}
              onClick={() => setEscuro(!escuro)}
            >
              {escuro ? <Sun /> : <Moon />}
            </button>
            <NavLink
              to="/favoritos"
              aria-label={'Favoritos (' + estado.favoritos.length + ')'}
            >
              <Heart fill={estado.favoritos.length ? 'currentColor' : 'none'} />
            </NavLink>
            <NavLink to="/sacola" aria-label={'Sacola (' + total + ')'}>
              <ShoppingBag />
              <span className="contagem">{total}</span>
            </NavLink>
          </nav>
        </header>
        <main>
          <Routes>
            <Route index element={<Catalogo />} />
            <Route path="/favoritos" element={<Catalogo salvos />} />
            <Route path="/produto/:id" element={<Produto />} />
            <Route path="/sacola" element={<Sacola />} />
            <Route path="/checkout" element={<Sacola checkout />} />
            <Route
              path="/concluido"
              element={
                <Aviso texto="Simulação concluída. Nenhuma cobrança foi feita." />
              }
            />
            <Route path="*" element={<Aviso texto="Página não encontrada" />} />
          </Routes>
        </main>
        <footer>Ordanoc · Loja fictícia para estudos de React</footer>
      </div>
    </Contexto.Provider>
  )
}
function Voltar() {
  return (
    <Link className="voltar" to="/">
      <ArrowLeft size={17} /> Coleção
    </Link>
  )
}
function Aviso({ texto }) {
  return (
    <section className="vazio">
      <h1>{texto}</h1>
      <Voltar />
    </section>
  )
}
function Favorito({ p }) {
  const { favoritos, dispatch } = useContext(Contexto)
  const ativo = favoritos.includes(p.id)
  return (
    <button
      className="favorito"
      aria-pressed={ativo}
      aria-label={'Favoritar ' + nome(p)}
      onClick={() => dispatch({ tipo: 'favorito', id: p.id })}
    >
      <Heart fill={ativo ? 'currentColor' : 'none'} />
    </button>
  )
}
function Catalogo({ salvos = false }) {
  const { produtos, favoritos } = useContext(Contexto)
  const [params, set] = useSearchParams()
  const busca = params.get('q') || ''
  const tipo = params.get('tipo') || ''
  function filtrar(k, v) {
    const novos = new URLSearchParams(params)
    if (v) novos.set(k, v)
    else novos.delete(k)
    set(novos, { replace: true })
  }
  const lista = produtos.filter(
    (p) =>
      (!salvos || favoritos.includes(p.id)) &&
      (!tipo || p.tipo === tipo) &&
      normalizar(nome(p)).includes(normalizar(busca.trim())),
  )
  return (
    <>
      {salvos ? (
        <>
          <Voltar />
          <h1>Favoritos</h1>
        </>
      ) : (
        <section className="campanha">
          <small>Ordanoc / 01</small>
          <h1>
            Coleção <em>Terra</em>
          </h1>
          <p>Algodão e linho em tons naturais.</p>
        </section>
      )}
      <div className="filtros">
        <div className="tipos">
          {['', 'Camiseta', 'Camisa'].map((t) => (
            <button
              key={t}
              aria-pressed={t === tipo}
              onClick={() => filtrar('tipo', t)}
            >
              {t ? t + 's' : 'Tudo'}
            </button>
          ))}
        </div>
        <label className="busca">
          <Search size={18} />
          <input
            type="search"
            aria-label="Buscar peças"
            placeholder="Buscar peças"
            value={busca}
            onChange={(e) => filtrar('q', e.target.value)}
          />
        </label>
      </div>
      <div className="grade">
        {lista.map((p) => (
          <article key={p.id}>
            <Link to={'/produto/' + p.id}>
              <img src={foto(p)} alt={nome(p)} />
              <h2>
                {p.tipo} {p.modelo}
              </h2>
              <div className="linha">
                <span>{p.cor}</span>
                <strong>{reais(p.preco)}</strong>
              </div>
            </Link>
            <Favorito p={p} />
          </article>
        ))}
      </div>
      {!lista.length && (
        <section className="vazio">
          {salvos && !favoritos.length ? (
            <>
              <p>Você ainda não salvou nenhuma peça.</p>
              <Voltar />
            </>
          ) : (
            <button onClick={() => set({})}>
              Nenhuma peça encontrada. Limpar filtros
            </button>
          )}
        </section>
      )}
    </>
  )
}
function Produto() {
  const { produtos, dispatch } = useContext(Contexto)
  const { id } = useParams()
  const p = produtos.find((x) => x.id === id)
  const [tamanho, escolher] = useState('')
  const navegar = useNavigate()
  if (!p) return <Aviso texto="Peça não encontrada" />
  return (
    <>
      <Voltar />
      <div className="produto">
        <GaleriaProduto key={id} foto={foto(p)} nome={nome(p)} />
        <section className="informacoes-produto">
          <h1>
            {p.tipo} <em>{p.modelo}</em>
          </h1>
          <p className="preco-produto">{reais(p.preco)}</p>
          <p className="descricao-produto">
            {p.modelo === 'Duna'
              ? 'Camiseta de algodão encorpado com caimento amplo, ombros deslocados e gola canelada.'
              : 'Camisa de linho com gola aberta, mangas curtas e caimento leve.'}
          </p>
          <div>Cor · {p.cor}</div>
          <div className="opcoes">
            {produtos
              .filter((x) => x.modelo === p.modelo)
              .map((x) => (
                <NavLink
                  key={x.id}
                  to={'/produto/' + x.id}
                  replace
                  aria-label={x.cor}
                  style={{ background: x.tom }}
                />
              ))}
          </div>
          <div>Tamanho</div>
          <div className="opcoes">
            {tamanhos.map((t) => (
              <button
                key={t}
                aria-pressed={tamanho === t}
                onClick={() => escolher(t)}
              >
                {t}
              </button>
            ))}
          </div>
          <div className="linha">
            <button
              className="botao-favorito"
              disabled={!tamanho}
              onClick={() => {
                dispatch({ tipo: 'quantidade', id, tamanho, delta: 1 })
                navegar('/sacola')
              }}
            >
              <ShoppingBag />
              {tamanho ? 'Adicionar à sacola' : 'Escolha um tamanho'}
            </button>
            <Favorito p={p} />
          </div>
        </section>
      </div>
    </>
  )
}
function Sacola({ checkout = false }) {
  const { produtos, itens, dispatch } = useContext(Contexto)
  const navegar = useNavigate()
  const linhas = itens.map((i) => ({
    ...i,
    p: produtos.find((p) => p.id === i.id),
  }))
  const total = linhas.reduce((s, i) => s + i.p.preco * i.qtd, 0)
  if (!linhas.length) return <Aviso texto="Sua sacola está vazia" />
  return (
    <>
      <Voltar />
      <h1>{checkout ? 'Finalizar pedido' : 'Sua sacola'}</h1>
      <div className="pedido">
        <section>
          {linhas.map(({ p, qtd, tamanho }) => {
            function mudar(delta) {
              dispatch({ tipo: 'quantidade', id: p.id, tamanho, delta })
            }
            return (
              <div className="item" key={p.id + tamanho}>
                <img src={foto(p)} alt="" />
                <div>
                  <Link to={'/produto/' + p.id}>{nome(p)}</Link>
                  <div>
                    Tamanho {tamanho} · {reais(p.preco)}
                  </div>
                  {checkout ? (
                    <span>Quantidade {qtd}</span>
                  ) : (
                    <div className="controles">
                      <button
                        disabled={qtd === 1}
                        onClick={() => mudar(-1)}
                        aria-label="Diminuir quantidade"
                      >
                        <Minus />
                      </button>
                      {qtd}
                      <button
                        onClick={() => mudar(1)}
                        aria-label="Aumentar quantidade"
                      >
                        <Plus />
                      </button>
                      <button
                        onClick={() => mudar(-qtd)}
                        aria-label={'Remover ' + nome(p) + ' ' + tamanho}
                      >
                        <Trash2 />
                      </button>
                    </div>
                  )}
                </div>
                <strong>{reais(p.preco * qtd)}</strong>
              </div>
            )
          })}
        </section>
        <aside>
          <div className="linha">
            <b>Total</b>
            <strong aria-live="polite">{reais(total)}</strong>
          </div>
          <p>Pedido simulado, sem cobrança ou envio.</p>
          {checkout ? (
            <form
              onSubmit={(e) => {
                e.preventDefault()
                dispatch({ tipo: 'finalizar' })
                navegar('/concluido', { replace: true })
              }}
            >
              <p>Use dados fictícios. Nada será enviado ou salvo.</p>
              <label>
                Nome
                <input
                  required
                  pattern=".*\S.*"
                  placeholder="Ana Silva"
                  autoComplete="off"
                />
              </label>
              <label>
                E-mail
                <input
                  type="email"
                  required
                  placeholder="ana@example.com"
                  autoComplete="off"
                />
              </label>
              <button className="botao-favorito">
                <Check />
                Confirmar simulação
              </button>
              <Link className="voltar" to="/sacola">
                Editar sacola
              </Link>
            </form>
          ) : (
            <Link className="botao-favorito" to="/checkout">
              Finalizar pedido
            </Link>
          )}
        </aside>
      </div>
    </>
  )
}
