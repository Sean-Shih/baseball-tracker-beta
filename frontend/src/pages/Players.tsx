import { useState, useEffect} from "react";
import type { FormEvent } from "react";
import { searchMlbPlayers } from "../services/mlbService";
import type { MlbPlayer } from "../services/mlbService";
import { getFavorites, removeFavorite, addFavorite } from "../services/favoriteService";

export default function Players() {

    const [search, setSearch] = useState("");
    const [players, setPlayers] = useState<MlbPlayer[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [hasSearched, setHasSearched] = useState(false);
    const [favoriteIds, setFavoriteIds] = useState<Set<number>>(new Set());
    const [favoriteLoadingIds, setFavoriteLoadingIds] = useState<Set<number>>(new Set());
    const [favoriteError, setFavoriteError] = useState<string | null>(null);

    useEffect(() => {

        let cancelled = false;

        async function loadFavorites() {
            try {
                const favorites = await getFavorites();

                if (!cancelled) {
                    setFavoriteIds(new Set(favorites.map((favorite) => favorite.mlbPlayerId)));
                }
            } catch (err) {
                if (!cancelled) {
                    setFavoriteError(err instanceof Error ? err.message : "Failed to load favorites.");
                }
            }
        } 

        loadFavorites();

        return () => { cancelled = true; };

    }, []);

    async function handleSearch(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        const trimmedSearch = search.trim();

        if (!trimmedSearch) {
            setError("Please enter a player name.");
            return;
        }

        setLoading(true);
        setError(null);
        setHasSearched(true);

        try {
            const results = await searchMlbPlayers(trimmedSearch);
            setPlayers(results);
        } catch (err) {
            setPlayers([]);
            setError(err instanceof Error ? err.message : "Something when wrong while searching for players.");
        } finally {
            setLoading(false);
        }
    }

    async function handleFavoriteToggle(mlbPlayerId: number) {
        const isFavorite = favoriteIds.has(mlbPlayerId);

        setFavoriteLoadingIds((previous) => {
            const next = new Set(previous);
            next.add(mlbPlayerId);
            return next;
        });

        setFavoriteError(null);

        try {
            if (isFavorite) {
                await removeFavorite(mlbPlayerId);

                setFavoriteIds((previous) => {
                    const next = new Set(previous);
                    next.delete(mlbPlayerId);
                    return next;
                });
            } else {
                await addFavorite(mlbPlayerId);

                setFavoriteIds((previous) => {
                    const next = new Set(previous);
                    next.add(mlbPlayerId);
                    return next;
                });
            }
        } catch (err) {
            setFavoriteError(err instanceof Error ? err.message : "Failed to update favorites");
        } finally {
            setFavoriteLoadingIds((previous) => {
                const next = new Set(previous);
                next.delete(mlbPlayerId);
                return next;
            });
        }
    }

    return (
        <main className="players-page">
            <div className="players-page-header">
                <h1>MLB Players</h1>
                <p>Search for MlB players and explore their statistics.</p>
            </div>

            <form className="players-search-form" onSubmit={handleSearch}>
                <input
                    type="search"
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Search players by name..."
                    aria-label="Search MLB players"
                />
                
                <button type="submit" disabled={loading}>
                    {loading ? "Searching..." : "Search"}
                </button>
            </form>

            {error && (
                <p className="players-error" role="alert">
                    {error}
                </p>
            )}

            {loading && (
                <p className="players-loading" role="status">
                    Searching for players...
                </p>
            )}

            {!loading && !error && hasSearched && players.length == 0 && (
                <p className="players-empty">
                    No players found. Try another search
                </p>
            )}

            {favoriteError && (
                <p className="players-error" role="alert">
                    {favoriteError}
                </p>
            )}

            {!loading && players.length > 0 && (
                <section className="players-results">
                    <h2>Search Results</h2>

                    <div className="players-results-list">
                        {players.map((player) => (
                            <article className="player-result-card" key={player.id}>
                                <div>   
                                    <h3>{player.fullName}</h3>
                                    <p>MLB ID: {player.id}</p>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => handleFavoriteToggle(player.id)}
                                    disabled={favoriteLoadingIds.has(player.id)}
                                    aria-label={favoriteIds.has(player.id) ? `Remove ${player.fullName} from favorites` : `Add ${player.fullName} to favorites`}
                                >
                                    {favoriteLoadingIds.has(player.id) ? "Updating" : favoriteIds.has(player.id) ? "★ Favorited" : "☆ Add to Favorites"}
                                </button>
                            </article>
                        ))}
                    </div>
                </section>
            )}
        </main>
    );
}