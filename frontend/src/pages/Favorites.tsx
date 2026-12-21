import { useEffect, useState } from "react";
import { getFavorites, removeFavorite, type Favorite } from "../services/favoriteService";
import { getMlbPlayer, getMlbPlayerStats, getMlbPitcherStats, type MlbPlayer, type MlbPlayerStats, type MlbPitchingStats } from "../services/mlbService";

interface FavoritePlayer { favorite: Favorite; player: MlbPlayer; hittingStats: MlbPlayerStats | null; pitchingStats: MlbPitchingStats | null }

export default function Favorites() {

    const [players, setPlayers] = useState<FavoritePlayer[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [removingIds, setRemovingIds] = useState<Set<number>>(new Set());

    useEffect(() => {
        let cancelled = false;

        async function loadFavorites() {
            setLoading(true);
            setError(null);

            try {
                const favorites = await getFavorites();

                const favoritePlayers = await Promise.all(
                    favorites.map(async (favorite) => {
                        const [player, hittingStats, pitchingStats] = 
                            await Promise.all([
                                getMlbPlayer(favorite.mlbPlayerId),
                                getMlbPlayerStats(favorite.mlbPlayerId),
                                getMlbPitcherStats(favorite.mlbPlayerId)
                            ]);

                        return { favorite, player, hittingStats, pitchingStats };
                }));

                if (!cancelled) setPlayers(favoritePlayers);
            } catch (err) {
                if (!cancelled) {
                    setError( err instanceof Error ? err.message : "Failed to load favorite players.")
                }
            } finally {
                if (!cancelled) setLoading(false);
            }
        }

        loadFavorites();

        return () => { cancelled = true; };
    }, []);

    if (loading) return <p>Loading Favorite Players...</p>

    if (error) return <p role="alert">{error}</p>

    async function handleRemoveFavorite(mlbPlayerId: number) {

        setRemovingIds((previous) => {
            const next = new Set(previous);
            next.add(mlbPlayerId);
            return next;
        });

        setError(null);

        try {
            await removeFavorite(mlbPlayerId);

            setPlayers((previous) => previous.filter((item) => item.favorite.mlbPlayerId !== mlbPlayerId));
        } catch (err) {
            setError(err instanceof Error ? err.message : "Failed to remove favorite.   ")
        } finally {
            setRemovingIds((previous) => {
                const next = new Set(previous);
                next.delete(mlbPlayerId);
                return next;
            });
        }
    }

    return (
        <main className="favorites-page">
            <header className="favorites-page-header">
                <div>
                    <h1>Favorites</h1>
                    <p>Your saved MLB players.</p>    
                </div>

                <div className="favorites-count">
                    <span>{players.length}</span>
                    <span>{players.length === 1 ? "Favorite Player" : "Favorite Players"}</span>
                </div>
            </header>

            {players.length === 0 ? (
                <p>You haven't added any favorite players yet.</p>    
            ) : (
                <div className="favorites-grid">
                    {players.map(({ favorite, player, hittingStats, pitchingStats }) => (
                        <article className="favorite-player-card" key={favorite.id}>
                            <h2>{player.fullName}</h2>
                            <p>MLB ID: {player.id}</p>

                            <button type="button" onClick={() => handleRemoveFavorite(favorite.mlbPlayerId)} disabled={removingIds.has(favorite.mlbPlayerId)}>
                                {removingIds.has(favorite.mlbPlayerId) ? "Removing..." : "Remove Favorite"}
                            </button>

                            {hittingStats && (
                                <section className="favorite-stats-section">
                                    <h3>Hitting Statistics</h3>

                                    <div className="favorite-stats-grid">
                                        <div className="favorite-stat">
                                            <span>AVG</span>
                                            <strong>{hittingStats.avg?.toFixed(3) ?? "-"}</strong>
                                        </div>

                                        <div className="favorite-stat">
                                            <span>OPS</span>
                                            <strong>{hittingStats.ops?.toFixed(3) ?? "-"}</strong>
                                        </div>

                                        <div className="favorite-stat">
                                            <span>Home Runs</span>
                                            <strong>{hittingStats.homeRuns ?? "-"}</strong>
                                        </div>
                                    </div>
                                </section>
                            )}

                            {pitchingStats && (
                                <section className="favorite-stats-section">
                                    <h3>Pitching Statistics</h3>

                                    <div className="favorite-stats-grid">
                                        <div className="favorite-stat">
                                            <span>ERA</span>
                                            <strong>{pitchingStats.era?.toFixed(2) ?? "-"}</strong>
                                        </div>

                                        <div className="favorite-stat">
                                            <span>WHIP</span>
                                            <strong>{pitchingStats.whip?.toFixed(2) ?? "-"}</strong>
                                        </div>

                                        <div className="favorite-stat">
                                            <span>Strikeouts</span>
                                            <strong>{pitchingStats.strikeOuts ?? "-"}</strong>
                                        </div>
                                    </div>
                                </section>
                            )}

                            {!hittingStats && !pitchingStats && (
                                <p>No season statistics available.</p>
                            )}
                        </article>
                    ))}
                </div>
            )}
        </main>
    );
}