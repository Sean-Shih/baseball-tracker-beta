import { useState } from "react";
import { Link } from "react-router-dom";
import type { Player } from "../types/player";
import { formatBattingStat, formatEra, formatOps } from "../utils/formatStats";

interface PlayerTableProps {
    players: Player[];
    onEdit: (player: Player) => void;
    onDelete: (player: Player) => void;
    isDeleting: boolean;
}

type SortKey = 
    | "name"
    | "team"
    | "position"
    | "battingAvg"
    | "obp"
    | "slugging"
    | "ops"
    | "era";

type SortDirection = "asc" | "desc";

function getSortValue(
    player: Player,
    key: SortKey
): string | number | null {
    switch (key) {
        case "name":
            return player.name;

        case "team":
            return player.team;

        case "position":
            return player.position;

        case "battingAvg": 
            return player.battingAvg ?? null;      

        case "obp":
            return player.obp ?? null;

        case "slugging":
            return player.slugging ?? null;

        case "ops":
            return player.ops ?? null;

        case "era": 
            return player.era ?? null;
    }
}

export default function PlayerTable( { players, onEdit, onDelete, isDeleting }: PlayerTableProps ) {


    const [sortKey, setSortKey] = useState<SortKey>("name");
    const [sortDirection, setSortDirection] = useState<SortDirection>("asc");

    const handleSort = (key: SortKey) => {
        if (sortKey === key) {
            setSortDirection((current) => current === "asc" ? "desc" : "asc");
        } else {
            setSortKey(key);
            setSortDirection("asc");
        }
    };

    const sortedPlayers = [...players].sort((a, b) => {
        const aValue = getSortValue(a, sortKey);
        const bValue = getSortValue(b, sortKey);

        if (aValue === null && bValue === null) return 0;

        if (aValue === null) return 1;
        if (bValue === null) return -1;

        let comparison: number;

        if (typeof aValue === "number" && typeof bValue === "number") {
            comparison = aValue - bValue;
        } else {
            comparison = String(aValue).localeCompare(String(bValue));
        }

        return sortDirection === "asc" ? comparison : -comparison;
    });

    const columns: {
        key: SortKey;
        label: string;
        accessibleLabel: string;
    }[] = [
        { key: "name", label: "Player", accessibleLabel: "Player" },
        { key: "team", label: "Team", accessibleLabel: "Team" },
        { key: "position", label: "Position", accessibleLabel: "Position" },
        { key: "battingAvg", label: "AVG", accessibleLabel: "Batting Average" },
        { key: "obp", label: "OBP", accessibleLabel: "On-Base Percentage" },
        { key: "slugging", label: "SLG", accessibleLabel: "Slugging" },
        { key: "ops", label: "OPS", accessibleLabel: "OPS" },
        { key: "era", label: "ERA", accessibleLabel: "ERA" },
    ];


    return (
        <div className="player-table-wrapper">
            <table className="player-table"> 
                {/* min-w-212.5 min */}
                <thead>
                    <tr>
                        {columns.map((column) => (
                            <th key={column.key}>
                                <button
                                    type="button"
                                    onClick={() => handleSort(column.key)}
                                    aria-label={column.accessibleLabel}
                                    aria-sort={
                                        sortKey === column.key
                                            ? sortDirection === "asc"
                                                ? "ascending"
                                                : "descending"
                                            : "none"
                                    }
                                    className={`player-table-sort ${
                                        sortKey === column.key ? "active" : ""
                                    }`}
                                >
                                    {column.label}

                                    <span aria-hidden="true">
                                        {sortKey === column.key
                                            ? sortDirection === "asc" ? "ꜛ" : "ꜜ"
                                            : "↕"}
                                    </span>
                                </button>
                            </th>
                        ))}
                        <th scope="col">Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {sortedPlayers.map((player) => (
                        <tr key={player.id}>
                            <td className="player-table-name">
                                <Link to={`/player/${player.id}`}>
                                    {player.name}
                                </Link>
                            </td>

                            <td>{player.team}</td>
                            <td>{player.position}</td>
                            <td>{formatBattingStat(player.battingAvg)}</td>
                            <td>{formatBattingStat(player.obp)}</td>
                            <td>{formatBattingStat(player.slugging)}</td>
                            <td>{formatOps(player.ops)}</td>
                            <td>{formatEra(player.era)}</td>

                            <td>
                                <div className="player-table-actions">
                                    <button
                                        type="button"
                                        onClick={() => onEdit(player)}
                                        className="player-table-edit"
                                    >
                                        Edit
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => onDelete(player)}
                                        className="player-table-delete"
                                        disabled={isDeleting}
                                    >
                                        Delete
                                    </button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>                
            </table>
        </div>
    );
}