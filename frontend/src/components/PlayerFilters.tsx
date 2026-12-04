
interface PlayerFiltersProps {
  teams: string[];
  positions: string[];
  selectedTeam: string;
  selectedPosition: string;
  onTeamChange: (team: string) => void;
  onPositionChange: (position: string) => void;
  onReset: () => void;
}

export default function PlayerFilters({
  teams,
  positions,
  selectedTeam,
  selectedPosition,
  onTeamChange,
  onPositionChange,
  onReset,
}: PlayerFiltersProps) {
  const hasActiveFilters =
    selectedTeam !== "All" || selectedPosition !== "All";

  return (
    <div className="player-filters">
      <div className="player-filter-group">
        <label htmlFor="team-filter">Team</label>
        <select
          id="team-filter"
          value={selectedTeam}
          onChange={(event) => onTeamChange(event.target.value)}
        >
          {teams.map((team) => (
            <option key={team} value={team}>
              {team}
            </option>
          ))}
        </select>
      </div>

      <div className="player-filter-group">
        <label htmlFor="position-filter">Position</label>
        <select
          id="position-filter"
          value={selectedPosition}
          onChange={(event) => onPositionChange(event.target.value)}
        >
          {positions.map((position) => (
            <option key={position} value={position}>
              {position === "All" ? "All positions" : position}
            </option>
          ))}
        </select>
      </div>

      <button
        type="button"
        onClick={onReset}
        disabled={!hasActiveFilters}
        className="player-filter-reset"
      >
        Reset filters
      </button>
    </div>
  );
}
