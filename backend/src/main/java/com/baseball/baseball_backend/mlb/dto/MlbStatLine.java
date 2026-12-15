
package com.baseball.baseball_backend.mlb.dto;

public record MlbStatLine(
        Integer gamesPlayed,
        Double avg,
        Double obp,
        Double slg,
        Double ops,
        Integer homeRuns,
        Integer rbi,
        Integer hits,
        Integer wins,
        Integer losses,
        Double era,
        Double whip,
        Integer strikeOuts,
        Integer saves,
        String inningsPitched
) {
}
