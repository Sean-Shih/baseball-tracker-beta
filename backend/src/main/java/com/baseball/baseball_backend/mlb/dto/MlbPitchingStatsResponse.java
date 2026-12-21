package com.baseball.baseball_backend.mlb.dto;

public record MlbPitchingStatsResponse(Integer gamesPlayed, Integer wins, Integer losses, Double era, Double whip, Integer strikeOuts, Integer saves, String inningsPitched) {
}
