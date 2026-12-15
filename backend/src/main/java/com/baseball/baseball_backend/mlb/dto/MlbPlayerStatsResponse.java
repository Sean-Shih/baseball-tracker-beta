package com.baseball.baseball_backend.mlb.dto;

public record MlbPlayerStatsResponse(
    Integer gamesPlayed,
    Double avg,
    Double obp,
    Double slg,
    Double ops,
    Integer homeRuns,
    Integer rbi,
    Integer hits
) {
}