import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import SearchBar from "../components/SearchBar";
import PlayerGrid from "../components/PlayerGrid";
import type { Player } from "../types/player";
import EditPlayerForm from "../components/EditPlayerForm";
import PlayerTable from "../components/PlayerTable";
import PlayerFilters from "../components/PlayerFilters";
import { deletePlayer, getPlayers } from "../services/playerService";

import OffensiveStatsChart from "../components/OffensiveStatsChart";
import EraChart from "../components/EraChart";
import AnalyticsSummary from "../components/AnalyticsSummary";
import DashboardOverview from "../components/DashboardOverview";

function Home() {

  const [searchTerm, setSearchTerm] = useState("");
  const [players, setPlayers] = useState<Player[]>([]);
  const [editingPlayer, setEditingPlayer] = useState<Player | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [fetchError, setFetchError] = useState("");
  const [viewMode, setViewMode] = useState<"cards" | "table">("cards");

  const [selectedTeam, setSelectedTeam] = useState("All");

  const [selectedPosition, setSelectedPosition] = useState("All");

  const teams = [
    "All",
    ...new Set(players.map((player) => player.team)),
  ];

  const positions = [
      "All",
      ...new Set(players.map((player) => player.position)),
  ];
  
  const fetchPlayers = () => {
    setIsLoading(true);
    setFetchError("");

    getPlayers()
      .then((data) => {
        setPlayers(data)
      })
      .catch((error) => {
        console.error("Error fetching players:", error);
        setFetchError("Unable to load players, please try again.");
      })
      .finally(() => {
        setIsLoading(false);
      })
  };

  // const handlePlayerAdded = () => {
  //   fetchPlayers();
  // };

  useEffect(() => {
    fetchPlayers();
  }, []);

  const filteredPlayers = players.filter((player) => {
    const query = searchTerm.trim().toLowerCase();

    const matchesSearch =
      player.name.toLowerCase().includes(query) ||
      player.team.toLowerCase().includes(query);

    const matchesTeam =
      selectedTeam === "All" ||
      player.team === selectedTeam;

    const matchesPosition =
      selectedPosition === "All" ||
      player.position === selectedPosition;

    return matchesSearch && matchesTeam && matchesPosition;
  });

  const handleEditPlayer = (player : Player) => {
    setEditingPlayer(player);
  };

  const handleDeletePlayer = (player: Player) => {

    if (isDeleting) return;
    
    const confirmed = window.confirm(`Are you sure you want to delete ${player.name}?`);

    if (!confirmed) return;
    
    setIsDeleting(true);
    setDeleteError("");

    deletePlayer(player.id)
      .then(() => {
        // fetchPlayers();
        setPlayers((currentPlayers) => 
          currentPlayers.filter((currentPlayer) => currentPlayer.id !== player.id)
        );
      })
      .catch((error) => {
        console.error("Error deleting player:", error);
        setDeleteError("Failed to delete player. Please try again.");
      })
      .finally(() => {
        setIsDeleting(false);
      });
  };

  return (
    <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8"> 

      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {!isLoading && !fetchError && (
          <>
            <DashboardOverview players={players} />
            <SearchBar searchTerm={searchTerm} onSearch={setSearchTerm} />
          </>
        )}
        
        
        {editingPlayer && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-blend-darken backdrop-contrast-50">
            <EditPlayerForm
              key={editingPlayer.id}
              player={editingPlayer}
              onPlayerUpdated={() => {
                setEditingPlayer(null);
                fetchPlayers();
              }}  
              onCancel={() => setEditingPlayer(null)}
            />
          </div>
        )}
      
        {deleteError && (
          <p role="alert" className="mb-4 text-red-600">
            {deleteError}
          </p>
        )}

        
        {!isLoading && !fetchError && (
          <div className="player-toolbar">
            <div className="view-toggle" role="group" aria-label="Player display mode">
              <button
                type="button"
                aria-label="Card View"
                onClick={() => setViewMode("cards")}
                className={`view-toggle-button ${viewMode === "cards" ? "active" : ""}`}
                aria-pressed={viewMode === "cards"}
              >
                <span aria-hidden="true">▦</span>
                Cards
              </button>

              <button
                type="button"
                aria-label="Table View"
                onClick={() => setViewMode("table")}
                className={`view-toggle-button ${viewMode === "table" ? "active" : ""}`}
                aria-pressed={viewMode === "table"}
              >
                <span aria-hidden="true">☷</span>
                Table
              </button>
            </div>
            <PlayerFilters 
              teams={teams}
              positions={positions}
              selectedTeam={selectedTeam}
              selectedPosition={selectedPosition}
              onTeamChange={setSelectedTeam}
              onPositionChange={setSelectedPosition}
              onReset={() => {
                setSearchTerm("");
                setSelectedTeam("All");
                setSelectedPosition("All");
              }}
            />

            <p className="ml-auto pb-2 text-sm text-gray-500">
              Showing {filteredPlayers.length} of {players.length} players
            </p>
          </div>
        )}
      </div>

      {isLoading ? (
        <div className="dashboard-state" role="status">
          <div className="dashboard-loading-spinner" aria-hidden="true" />
          <h2>Loading players...</h2>
          <p>Fetching your player data</p>
        </div>
      ): fetchError ? (
        <div className="dashboard-state" role="status">
          <div className="dashboard-state-icon" aria-hidden="true">
            !
          </div>
          <h2>Unable to load players</h2>
          <p>{fetchError}</p>

          <button
            type="button"
            onClick={fetchPlayers}
            className="dashboard-retry-button"
          >
            Try again
          </button>
        </div>
      ) : (
        <>
          {filteredPlayers.length === 0 ? (
            players.length === 0 ? (
              <div className="dashboard-state" role="status">
                <div className="dashboard-state-icon" aria-hidden="true">
                  ⚾
                </div>
                <h2>No players tracked yet</h2>
                <p>
                  Add your first player to start building your baseball analytics dashboard.
                </p>
                <Link
                  to="/players/new"
                  className="dashboard-primary-link"
                > 
                  Add Player
                </Link>
              </div>
            ) : (
              <div className="dashboard-state" role="status">
                <div className="dashboard-state-icon" aria-hidden="true">
                  <span>⌕</span>
                </div>
                <h2>No players found</h2>
                <p>Try a different player name or adjust your team and position filters</p>
                <button
                  type="button"
                  className="dashboard-retry-button"
                  onClick={() => { setSearchTerm(""); setSelectedTeam("All"); setSelectedPosition("All");}}
                >
                  Clear filters
                </button>
              </div>  
            )
          ) : (
            viewMode === "cards" ? (
              <PlayerGrid 
                players={filteredPlayers}
                onEdit={handleEditPlayer}
                onDelete={handleDeletePlayer}
                isDeleting={isDeleting}
              />
          ) : (
            <PlayerTable 
              players={filteredPlayers}
              onEdit={handleEditPlayer}
              onDelete={handleDeletePlayer}
              isDeleting={isDeleting}
            />
          )
        )}

        <div className="dashboard-analytics-grid">
          <OffensiveStatsChart players={players} />
          <EraChart players={players} />
        </div>

        <AnalyticsSummary players={players} />
      </>
          
      )}
    </div>
  );
}

export default Home;