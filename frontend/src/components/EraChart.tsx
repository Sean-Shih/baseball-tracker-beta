import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import type { Player } from "../types/player";


interface EraChartProps {
    players: Player[];
}

export default function EraChart({
    players
}: EraChartProps) {

    const chartData = players.filter((player) => 
        player.position === "P" && player.era != null && 
        Number.isFinite(player.era)
    ).map((player) => ({
        name: player.name,
        era: player.era as number,
    })).sort(
        (a, b) => a.era - b.era
    );

    return (
        <section className="analytics-chart">
                <div className="analytics-chart-header">
                    <div>
                        <h2>Pitcher Statistics</h2>
                        <p>Compare pitching statistics</p>
                    </div>
                </div>
            
            {chartData.length === 0 ? (
                <p className="analytics-empty">No ERA data available.</p>
            ) : (
                <>
                    <p className="analytics-chart-subtitle">Lower ERA indicates fewer earned runs allowed per nine innings.</p>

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
                                    formatter={(value) => Number(value).toFixed(2)}
                                    contentStyle={{
                                        background: "var(--color-card)",
                                        border: "1px solid var(--color-border)",
                                        borderRadius: "8px",
                                        color: "var(--color-text-primary)"
                                    }}
                                />

                                <Bar 
                                    dataKey="era"
                                    name="ERA"
                                    fill="#10b981"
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
