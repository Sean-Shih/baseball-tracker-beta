import { Link, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import type { Player } from "../types/player";
import StatCard from "../components/StatCard";
import {
    formatBattingStat,
    formatEra,
    formatOps
} from "../utils/formatStats";
import { getPlayerById } from "../services/playerService";
import playerPlaceholder from "../assets/player_placeholder.jpg";

export default function PlayerDetails() {
    const { id } = useParams();

    const [player, setPlayer] = useState<Player | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        setLoading(true);
        setError("");

        getPlayerById(Number(id))
            .then((data) => setPlayer(data))
            .catch((error) => {
                console.error("Error fetching player:", error);
                setError("Unable to fetch player details. Please try again.");
            })
            .finally(() => setLoading(false));
    }, [id]);

    if (loading) {
        return (
            <div className="player-details-state">
                <p>Loading player...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="player-details-state">
                <p className="player-details-error">Error: {error}</p>
                <Link to="/" className="player-details-back">
                    Back to Dashboard
                </Link>
            </div>
        );
    }

    if (!player) {
        return (
            <div className="player-details-state">
                <h1>Player Not Found</h1>
                <Link to="/" className="player-details-back">
                    Back to Dashboard
                </Link>
            </div>
        );
    }

    const isPitcher = player.position === "P";

    return (
        <div className="player-details-page">
            <Link to="/" className="player-details-back">
                <span aria-hidden="true">←</span>
                Back to Dashboard
            </Link>

            <section className="player-details-profile">
                <div className="player-details-image-wrapper">
                    <img
                        src={playerPlaceholder}
                        alt={`${player.name} placeholder`}
                        className="player-details-image"
                    />
                </div>

                <div className="player-details-info">
                    <div className="player-details-label">
                        {player.position}
                    </div>

                    <h1 className="player-details-name">
                        {player.name}
                    </h1>

                    <p className="player-details-team">
                        {player.team}
                    </p>

                    <div className="player-details-highlight">
                        <p className="player-details-highlight-label">
                            {isPitcher ? "Earned Run Average" : "Batting Average"}
                        </p>

                        <p className="player-details-highlight-value">
                            {isPitcher
                                ? formatEra(player.era)
                                : formatBattingStat(player.battingAvg)}
                        </p>
                    </div>
                </div>
            </section>

            <section className="player-details-statistics">
                <div className="player-details-section-header">
                    <h2>Player Statistics</h2>
                    <p>Performance overview</p>
                </div>

                <div className="player-details-stat-grid">
                    <StatCard
                        label="Team"
                        value={player.team}
                    />
                    <StatCard
                        label="Position"
                        value={player.position}
                    />
                    <StatCard
                        label="Batting Average"
                        value={formatBattingStat(player.battingAvg)}
                    />
                    <StatCard
                        label="On-Base Percentage"
                        value={formatBattingStat(player.obp)}
                    />
                    <StatCard
                        label="Slugging Percentage"
                        value={formatBattingStat(player.slugging)}
                    />
                    <StatCard
                        label="OPS"
                        value={formatOps(player.ops)}
                    />
                    <StatCard
                        label="ERA"
                        value={formatEra(player.era)}
                    />
                </div>
            </section>
        </div>
    );
}