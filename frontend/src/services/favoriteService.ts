const API_BASE_URL =
    import.meta.env.VITE_API_BASE_URL ?? "http://localhost:8080";

export interface Favorite {
    id: number;
    mlbPlayerId: number;
}

// Get all favorites
export async function getFavorites(): Promise<Favorite[]> {
    const response = await fetch(`${API_BASE_URL}/api/favorites`);

    if (!response.ok) {
        throw new Error(
            `Failed to retrieve favorites: ${response.status}`
        );
    }

    return response.json();
}

// Add a favorite
export async function addFavorite(
    mlbPlayerId: number
): Promise<Favorite> {
    const response = await fetch(
        `${API_BASE_URL}/api/favorites/${mlbPlayerId}`,
        { method: "POST" }
    );

    if (!response.ok) {
        const errorData = await response.json().catch(() => null);

        throw new Error(
            errorData?.message ??
                `Failed to add favorite: ${response.status}`
        );
    }

    return response.json();
}

// Remove a favorite
export async function removeFavorite( mlbPlayerId: number ): Promise<void> {
    const response = await fetch(
        `${API_BASE_URL}/api/favorites/${mlbPlayerId}`,
        { method: "DELETE" }
    );

    if (!response.ok) {
        const errorData = await response.json().catch(() => null);

        throw new Error(
            errorData?.message ?? `Failed to remove favorite: ${response.status}`
        );
    }
}