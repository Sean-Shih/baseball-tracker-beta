package com.baseball.baseball_backend.mlb.dto;

import java.util.List;

public record MlbStatsApiResponse(
        List<StatGroup> stats
) {
    public record StatGroup(
            List<StatSplit> splits
    ) {
    }

    public record StatSplit(
            MlbStatLine stat
    ) {
    }
}
