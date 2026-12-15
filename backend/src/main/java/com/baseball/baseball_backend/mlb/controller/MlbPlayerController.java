package com.baseball.baseball_backend.mlb.controller;

import com.baseball.baseball_backend.mlb.dto.MlbPitchingStatsResponse;
import com.baseball.baseball_backend.mlb.dto.MlbPlayerResponse;
import com.baseball.baseball_backend.mlb.dto.MlbPlayerStatsResponse;
import com.baseball.baseball_backend.mlb.service.MlbStatsApiService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.RequestParam;

import java.util.List;


@RestController
@RequestMapping("/api/mlb/players")
public class MlbPlayerController {

    private final MlbStatsApiService mlbStatsApiService;

    public MlbPlayerController(MlbStatsApiService mlbStatsApiService) {
        this.mlbStatsApiService = mlbStatsApiService;
    }

    @GetMapping("/{id}")
    public MlbPlayerResponse getPlayerById(@PathVariable int id) {
        return mlbStatsApiService.getPlayerById(id);
    }

    @GetMapping
    public List<MlbPlayerResponse> searchPlayers(@RequestParam String search) {
        return mlbStatsApiService.searchPlayers(search);
    }

    @GetMapping("/{id}/stats")
    public MlbPlayerStatsResponse getPlayerStats(@PathVariable int id) {
        return mlbStatsApiService.getPlayerStats(id);
    }

    @GetMapping("/{id}/stats/pitching")
    public MlbPitchingStatsResponse getPitchingStats(@PathVariable int id) {
        return mlbStatsApiService.getPitchingStats(id);
    }
    
}
