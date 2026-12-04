import type { Player } from "../types/player";

import {
    calculateAverageBattingAverage,
    calculateAverageObp,
    calculateAverageSlugging,
    calculateAverageOps,
    calculateAverageEra,
    getBattingAverageLeaders,
    getObpLeaders,
    getSluggingLeaders,
    getOpsLeaders,
    getEraLeaders,
} from "../utils/playerAnalytics"

interface AnalyticsSummaryProps {
    players: Player[];
}

export default function AnalyticsSummary({
    players
}: AnalyticsSummaryProps) {

    const totalPlayers = players.length;

    const totalPitchers = players.filter((player) => player.position === "P").length;

    const totalPositionPlayers = totalPlayers - totalPitchers;

    const averageAVG = calculateAverageBattingAverage(players);
    const averageOBP = calculateAverageObp(players);
    const averageSLG = calculateAverageSlugging(players);
    const averageOPS = calculateAverageOps(players);
    const averageERA = calculateAverageEra(players);


    const avgLeaders = getBattingAverageLeaders(players);
    const obpLeaders = getObpLeaders(players);
    const slgLeaders = getSluggingLeaders(players);
    const opsLeaders = getOpsLeaders(players);
    const eraLeaders = getEraLeaders(players);

    const formatBattingStat = (value: number | null) => value === null ? "N/A" : value.toFixed(3);
    const formatEra = (value: number | null) => value === null ? "N/A" : value.toFixed(2);

    return (

        <section className="analytics-summary">
            <div className="analytics-section-heading">
                <h2>Roster Analytics</h2> 
                <p>Detailed statistics and performance leaders</p>
            </div>

            <div className="analytics-summary-group">
                <h3>Roster Breakdown</h3>

                <div className="analytics-summary-grid three-columns">
                    <SummaryCard label="Total Players" value={totalPlayers.toString()}/>
                    <SummaryCard label="Pitchers" value={totalPitchers.toString()}/>
                    <SummaryCard label="Position Players" value={totalPositionPlayers.toString()}/>
                </div>
            </div>

            <div className="analytics-summary-group">
                <h3>Offensive Statistic Averages</h3>

                <div className="analytics-summary-grid four-columns">
                    <SummaryCard 
                        label="Average Batting Average"
                        value={formatBattingStat(averageAVG)}
                    />

                    <SummaryCard 
                        label="Average On-Base Percentage"
                        value={formatBattingStat(averageOBP)}
                    />

                    <SummaryCard 
                        label="Average Slugging Percentage"
                        value={formatBattingStat(averageSLG)}
                    />

                    <SummaryCard 
                        label="Average On-Base + Slugging Percentage"
                        value={formatBattingStat(averageOPS)}
                    />
                </div>
            </div>

            <div className="analytics-summary-group">
                <h3>Pitching Statistics</h3>

                <div className="analytics-summary-grid">
                    <SummaryCard 
                        label="Average ERA"
                        value={formatEra(averageERA)}
                    />
                </div>
            </div>

            <div className="analytics-summary-group">
                <h3>Statistical Leaders</h3>

                <div className="analytics-summary-grid">
                    <LeaderCard 
                        title="Highest AVG"
                        players={avgLeaders}
                        getValue={(player) => player.battingAvg}
                        formatValue={formatBattingStat}
                        emptyMessage="No valid Batting Averages available"
                    />

                    <LeaderCard 
                        title="Highest OBP"
                        players={obpLeaders}
                        getValue={(player) => player.obp}
                        formatValue={formatBattingStat}
                        emptyMessage="No valid OBP available"
                    />

                    <LeaderCard 
                        title="Highest SLG"
                        players={slgLeaders}
                        getValue={(player) => player.slugging}
                        formatValue={formatBattingStat}
                        emptyMessage="No valid SLG available"
                    />

                    <LeaderCard 
                        title="Highest OPS"
                        players={opsLeaders}
                        getValue={(player) => player.ops ?? (player.obp != null && player.slugging != null ? player.obp + player.slugging : null)}
                        formatValue={formatBattingStat}
                        emptyMessage="No valid OPS available"
                    />

                    <LeaderCard 
                        title="Lowest ERA"
                        players={eraLeaders}
                        getValue={(player) => player.era}
                        formatValue={formatEra}
                        emptyMessage="No valid ERA available"
                    />
                </div>
            </div>
        </section>
    );
}

interface SummaryCardProps {
    label: string;
    value: string;
}

function SummaryCard({ label, value }: SummaryCardProps) {
    return (
        <div className="analytics-summary-card">
            <p>{label}</p>
            <strong>{value}</strong>
        </div>
    );
}

interface LeaderCardProps {
    title: string;
    players: Player[];
    getValue: (player: Player) => number | null;
    formatValue: (value: number | null) => string;
    emptyMessage: string;
}

function LeaderCard({ title, players, getValue, formatValue, emptyMessage }: LeaderCardProps) {
    return (
        <div className="analytics-leader-card">
            <h4>{title}</h4>

            {players.length === 0 ? (
                <p className="analytics-empty">{emptyMessage}</p>
            ) : (
                <div className="analytics-leader-list">
                    {players.map((player, index) => (
                        <div className="analytics-leader-row" key={player.id}>
                            <span className="analytics-leader-rank">
                                {index + 1}
                            </span>
                            <span className="analytics-leader-name">
                                {player.name}
                            </span>

                            <strong className="text-xl">
                                {formatValue(getValue(player))}
                            </strong>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}