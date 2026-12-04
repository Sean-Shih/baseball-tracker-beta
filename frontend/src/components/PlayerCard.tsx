import { useEffect, useRef, useState } from "react";
import type { Player } from "../types/player";
import { Link } from "react-router-dom";
import { formatBattingStat, formatEra } from "../utils/formatStats";
import playerPlaceholder from "../assets/player_placeholder.jpg"

interface PlayerCardProps {
    player: Player;
    onEdit: (player: Player) => void;
    onDelete: (player: Player) => void;
    isDeleting: boolean;
}

 export default function PlayerCard({ player, onEdit, onDelete, isDeleting }: PlayerCardProps) {

    const [menuOpen, setMenuOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!menuOpen) return;

        const handleClickOutside = (e: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
                setMenuOpen(false);
            }
        };
        const handleEscape = (e: KeyboardEvent) => {
            if (e.key == "Escape") setMenuOpen(false);
        };

        document.addEventListener("mousedown", handleClickOutside);
        document.addEventListener("keydown", handleEscape);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
            document.removeEventListener("keydown", handleEscape);
        };
    }, [menuOpen]);

    // const ops = player.obp != null && player.slugging != null ? player.obp + player.slugging : null;

    return (

        <article className="player-card">
            <Link to={`/player/${player.id}`} className="player-card-link">
                <div className="player-card-image-wrapper">
                    <img
                        src={playerPlaceholder}
                        alt={`${player.name} (placeholder)`}
                        className="player-card-image"
                    />
                    <span className="player-card-position">
                        {player.position}
                    </span>
                </div>

                <div className="player-card-content">
                    <p className="player-card-team">{player.team}</p>

                    <h3 className="player-card-name" title={player.name}>{player.name}</h3>

                    <div className="player-card-stat">
                        <p className="player-card-stat-label">{player.position === "P" ? "Earned Run Average" : "AVG / OBP / SLG"}</p>

                        <p className="player-card-stat-value">
                            {player.position === "P" ? formatEra(player.era) : [formatBattingStat(player.battingAvg), formatBattingStat(player.obp), formatBattingStat(player.slugging),].join("/")}

                        </p>
                    </div>
                </div>
            </Link>

            <div ref={menuRef} className="player-card-menu">
                <button
                    type="button"
                    aria-label={`Player options for ${player.name}`}
                    aria-haspopup="menu"
                    aria-expanded={menuOpen}
                    onClick={() => setMenuOpen((open) => !open)}
                    className="player-card-menu-trigger"
                >
                    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <circle cx="5" cy="12" r="2"/>
                        <circle cx="12" cy="12" r="2"/>
                        <circle cx="19" cy="12" r="2"/>
                    </svg>
                </button>

                {menuOpen && (
                    <div className="player-card-menu-dropdown" role="menu">
                        <button 
                            type="button"
                            role="menuitem"
                            onClick={() => {
                                setMenuOpen(false);
                                onEdit(player);
                            }}
                            className="player-card-menu-item"
                        >
                            Edit
                        </button>

                        <button 
                            type="button"
                            role="menuitem"
                            disabled={isDeleting}
                            onClick={() => {
                                setMenuOpen(false);
                                onDelete(player);
                            }}
                            className="player-card-menu-item player-card-menu-delete"
                        >
                            Delete
                        </button>
                    </div>
                )}
            </div>
        </article>
    );    
}