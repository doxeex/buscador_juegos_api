import { useEffect, useState } from "react"
import GameCard from "./GameCard"

export interface Game{
  id:number
  title:string
  category: string
  platform:string
  genre: string
  thumbnail: string
}

export default function App(){
  const [games, setGames] = useState<Game[]>([])
  const [error, setError] = useState<string | null>(null)
  const [texto, setTexto] = useState("")
  const [categoria, setCategoria] = useState("")
  const [cargando, setCargando] = useState(false)
  const [cantidad, setCantidad] = useState(30)

  useEffect(() => {
    const url = categoria
    ? `https://www.freetogame.com/api/games?category=${categoria}`
    : 'https://www.freetogame.com/api/games'
    setCargando(true)
    setError(null)
    fetch(url)
      .then(response => response.json())
      .then(res => setGames(res))
      .catch((err) => setError(err.message))
      .finally(() => setCargando(false))
  }, [categoria])

  const resultado = games.filter((game) =>
  game.title.toLowerCase().includes(texto.toLowerCase())
  )
  return ( 
    <div className="App">
          <header className="header">
            <h1>Free<span className="neon">2</span>Game</h1>
            <p className="subtitulo">Descubre los mejores juegos free-to-play</p>
        </header>
        {error && <p>Error: {error}</p>}
        {cargando && <h1>Cargando...</h1>}
        <div className="controls">
        <select value={categoria} onChange={(e) => setCategoria(e.target.value)}>
          <option value="">Todas</option>
          <option value="shooter">Shooter</option>
          <option value="mmorpg">MMORPG</option>
          <option value="strategy">Strategy</option>
        </select>
      <input 
        type="text" 
        value={texto} 
        onChange={(e) => setTexto(e.target.value)}/>
        </div>
      <div className="games-grid">
        {resultado.slice(0, cantidad).map((game) => (
          <GameCard key={game.id} game={game} />
        ))}
        {cantidad < resultado.length && (
        <button className="btn-cargar" onClick={() => setCantidad(cantidad + 30)}>
          Cargar más
        </button>
        )}
      </div>
      <button className="btn-arriba" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
        ↑
      </button>
      <footer className="footer">
        <p>Datos proporcionados por <a href="https://www.freetogame.com" target="_blank">FreeToGame</a></p>
      </footer>
    </div>
  )
}