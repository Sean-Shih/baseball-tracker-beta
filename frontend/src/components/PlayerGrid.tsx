import type { Player } from "../types/player";
import PlayerCard from "./PlayerCard";

interface PlayerGridProps {
    players: Player[];
    onEdit: (player: Player) => void;
    onDelete: (player: Player) => void;
    isDeleting: boolean;
}

export default function PlayerGrid( {players, onEdit, onDelete, isDeleting }: PlayerGridProps) {

    return (
        <div id='playerCards' className="player-grid">
            {players.map((player =>
                <PlayerCard 
                    key={player.id}
                    player={player}
                    onEdit={onEdit}
                    onDelete={onDelete}
                    isDeleting={isDeleting}
                />
            ))}
        </div>
    );
}