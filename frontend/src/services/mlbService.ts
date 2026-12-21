const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:8080";

export interface MlbPlayer {
    id: number,
    fullName: string;
}

export interface MlbPlayerStats {
    gamesPlayed: number | null;
    avg: number | null;
    obp: number | null;
    slg: number | null;
    ops: number | null;
    homeRuns: number | null;
    rbi: number | null;
    hits: number | null;
}

export interface MlbPitchingStats {
    gamesPlayed: number | null;
    wins: number | null;
    losses: number | null;
    era: number | null;
    whip: number | null;
    strikeOuts: number | null;
    saves: number | null;
    inningsPitched: string | null;
}

async function fetchMlbApi<T>(endpoint: string): Promise<T> {
    const response = await fetch(`${API_BASE_URL}/api/mlb${endpoint}`);

    if (!response.ok) { 
        const errorData = await response.json().catch(() => null);

        throw new Error(
            errorData?.message ?? `MLP API request failed with status ${response.status}`
        );
    }

    const responseText = await response.text();

    if (!responseText.trim()) {
        return null as T;
    }

    return JSON.parse(responseText) as T;
}

export function searchMlbPlayers(search: string): Promise<MlbPlayer[]> {
    const trimmedSearch = search.trim();

    if (!trimmedSearch) throw new Error("Search term cannot be empty");

    return fetchMlbApi<MlbPlayer[]>(`/players?search=${encodeURIComponent(trimmedSearch)}`);
}

export function getMlbPlayer(id: number): Promise<MlbPlayer> {
    return fetchMlbApi<MlbPlayer>(`/players/${id}`);
}

export function getMlbPlayerStats(id: number): Promise<MlbPlayerStats | null> {
    return fetchMlbApi<MlbPlayerStats | null>(`/players/${id}/stats`);
}

export function getMlbPitcherStats(id: number): Promise<MlbPitchingStats | null> {
    return fetchMlbApi<MlbPitchingStats | null>(`/players/${id}/stats/pitching`);
}