import type { Player } from "../types/player";
import {
  calculateAverageBattingAverage,
  calculateAverageEra,
} from "../utils/playerAnalytics";

interface DashboardOverviewProps {
  players: Player[];
}

export default function DashboardOverview({
  players,
}: DashboardOverviewProps) {
  const totalPlayers = players.length;
  const totalTeams = new Set(players.map((player) => player.team)).size;

  const averageAVG = calculateAverageBattingAverage(players);
  const averageERA = calculateAverageEra(players);

  const formatAVG = (value: number | null) =>
    value === null ? "N/A" : value.toFixed(3);

  const formatERA = (value: number | null) =>
    value === null ? "N/A" : value.toFixed(2);

  const stats = [
    {
      label: "Tracked Players",
      value: totalPlayers.toString(),
      description: "Players in your roster",
    },
    {
      label: "Teams Represented",
      value: totalTeams.toString(),
      description: "Unique MLB teams",
    },
    {
      label: "Avg. Batting Average",
      value: formatAVG(averageAVG),
      description: "Roster batting average",
    },
    {
      label: "Avg. ERA",
      value: formatERA(averageERA),
      description: "Roster pitching ERA",
    },
  ];

  return (
    <section className="dashboard-overview">
      <div className="dashboard-overview-grid">
        {stats.map((stat) => (
          <div key={stat.label} className="dashboard-stat-card">
            <p className="dashboard-stat-label">{stat.label}</p>
            <p className="dashboard-stat-value">{stat.value}</p>
            <p className="dashboard-stat-description">
              {stat.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}