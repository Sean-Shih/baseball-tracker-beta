import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import type { Player } from "../types/player";
import { useState } from "react";


interface OffensiveStatsProps {
    players: Player[];
}

type OffensiveStat = "battingAvg" | "obp" | "slugging" | "ops";

const statOptions: { value: OffensiveStat; label: string }[] = [
    { value: "battingAvg", label: "Batting Average (AVG)" },
    { value: "obp", label: "On-Base Percentage (OBP)" },
    { value: "slugging", label: "Slugging Percentage (SLG)" },
    { value: "ops", label: "On-base Plus Slugging (OPS)" },
];

export default function OffensiveStatsChart({
    players
}: OffensiveStatsProps) {

    const [selectedStat, setSelectedStat] = useState<OffensiveStat>("battingAvg");

    const selectedLabel = statOptions.find((option) => option.value === selectedStat)?.label ?? "";

    const chartData = players.filter((player) => player.position !== "P").filter((player) => {
        const value = player[selectedStat];
        return value != null && Number.isFinite(value);
    }).map((player) => ({
        name: player.name,
        value: player[selectedStat] as number,
    })).sort(
        (a, b) => b.value - a.value);

    return (
        <section className="analytics-chart">
            <div className="analytics-chart-header">
                <div>
                    <h2>Offensive Statistics Comparison</h2>
                    <p>Compare offensive performance</p>
                </div>

                <select
                    aria-label="Select offensive statistic"
                    value={selectedStat}
                    onChange={(event) => setSelectedStat(event.target.value as OffensiveStat)}
                    className="analytics-select"
                > 
                    {statOptions.map((option) => (
                        <option key={option.value} value={option.value}>
                            {option.label}
                        </option>
                    ))}
                </select>
            </div>

            {chartData.length === 0 ? (
                <p className="analytics-empty">No {selectedLabel} data available</p>
            ) : (
                <>
                    <p className="analytics-chart-subtitle">Showing {selectedLabel}</p>

                    <div className="analytics-chart-container">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart
                                data={chartData}
                                margin={{ top: 10, right: 15, left: 0, bottom: 55 }}
                            >
                                <CartesianGrid
                                    stroke="var(--color-border)"
                                    strokeDasharray="3 3"
                                    vertical={false}
                                />

                                <XAxis 
                                    dataKey="name"
                                    interval={0}
                                    angle={-25}
                                    textAnchor="end"
                                    height={70}
                                    tick={{ fill: "var(--color-text-secondary)", fontSize: 12 }}
                                    axisLine={{ stroke: "var(--color-border)" }}
                                    tickLine={false}
                                />

                                <YAxis 
                                    domain={[0, "auto"]}
                                    tick={{ fill: "var(--color-text-secondary)", fontSize: 12 }}
                                    axisLine={{ stroke: "var(--color-border)" }}
                                    tickLine={false}
                                />

                                <Tooltip 
                                    formatter={(value) => Number(value).toFixed(3)}
                                    contentStyle={{
                                        background: "var(--color-card)",
                                        border: "1px solid var(--color-border)",
                                        borderRadius: "8px",
                                        color: "var(--color-text-primary)"
                                    }}
                                />

                                <Bar 
                                    dataKey="value"
                                    name={selectedStat.toUpperCase()}
                                    fill="#3b82f6"
                                    radius={[5, 5, 0, 0]}
                                />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </>
            )}

        </section>
    );
}