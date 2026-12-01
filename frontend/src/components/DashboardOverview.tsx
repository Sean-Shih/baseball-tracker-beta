import type { Player } from "../types/player";
import { calculateAverageBattingAverage, calculateAverageEra } from "../utils/playerAnalytics";

interface DashboardOverviewProps {
  players: Player[];
}

export default function DashboardOverview({ players }: DashboardOverviewProps) {
  const totalPlayers = players.length;
  const totalTeams = new Set(players.map(player => player.team)).size;

  const averageAVG = calculateAverageBattingAverage(players);
  const averageERA = calculateAverageEra(players);


}