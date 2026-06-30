import type { Game } from "./App"

interface GameCardProps {
    game: Game
}

export default function GameCard ({ game }: GameCardProps){
    return (
        <div className="game-card">
            <img src={game.thumbnail} alt={game.title} />
            <div className="game-card-info">
                <h3>{game.title}</h3>
                <p>{game.genre}</p>
                <p>{game.platform}</p>
            </div>
        </div>
    )
}