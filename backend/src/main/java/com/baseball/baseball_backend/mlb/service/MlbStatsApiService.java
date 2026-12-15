package com.baseball.baseball_backend.mlb.service;

import com.baseball.baseball_backend.mlb.dto.MlbPeopleResponse;
import com.baseball.baseball_backend.mlb.dto.MlbPitchingStatsResponse;
import com.baseball.baseball_backend.mlb.dto.MlbPlayerResponse;
import com.baseball.baseball_backend.mlb.dto.MlbPlayerStatsResponse;
import com.baseball.baseball_backend.mlb.dto.MlbStatLine;
import com.baseball.baseball_backend.mlb.dto.MlbStatsApiResponse;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

import java.util.List;

@Service 
public class MlbStatsApiService {
    
    private final RestClient restClient;

    private MlbPlayerStatsResponse mapHittingStats(MlbStatLine stat) {
        return new MlbPlayerStatsResponse(
            stat.gamesPlayed(),
            stat.avg(),
            stat.obp(),
            stat.slg(),
            stat.ops(),
            stat.homeRuns(),
            stat.rbi(),
            stat.hits()
        );
    }

    private MlbPitchingStatsResponse mapPitchingStats(MlbStatLine stat) {
        return new MlbPitchingStatsResponse(
            stat.gamesPlayed(),
            stat.wins(),
            stat.losses(),
            stat.era(),
            stat.whip(),
            stat.strikeOuts(),
            stat.saves(),
            stat.inningsPitched()
        );
    }

    // Spring automatically provides RestClient bean configured in MlbApiConfig.java
    public MlbStatsApiService(RestClient mlbRestClient) {
        this.restClient = mlbRestClient;
    }

    public MlbPlayerResponse getPlayerById(int mlbPlayerId) {
        if (mlbPlayerId <= 0 ) throw new IllegalArgumentException("MlB player ID must be positive.");

        MlbPeopleResponse response = restClient.get().uri("/people/{id}", mlbPlayerId).retrieve().body(MlbPeopleResponse.class);

        if (response == null || response.people() == null || response.people().isEmpty()) throw new IllegalArgumentException("MLB player not found: " + mlbPlayerId);

        return response.people().get(0);
    }    

    public List<MlbPlayerResponse> searchPlayers(String search) {
        
        // reject empty search terms
        if (search == null || search.isBlank()) throw new IllegalArgumentException("Search term cannot be empty.");

        // call MLB API with player's name and convert response to DTO
        MlbPeopleResponse response = restClient.get().uri(uriBuilder -> uriBuilder.path("/sports/1/players").queryParam("season", 2026)
            .build()).retrieve().body(MlbPeopleResponse.class);

        if (response == null || response.people() == null) return List.of();

        String searchTerm = search.trim().toLowerCase();

        // return matching players
        return response.people().stream().filter(player -> player.fullName() != null).filter(player -> player.fullName()
                .toLowerCase().contains(searchTerm)).toList();
    }

    public MlbPlayerStatsResponse getPlayerStats(int mlbPlayerId) {

        if (mlbPlayerId < 0) throw new IllegalArgumentException("MLB player ID must be positive.");

        MlbStatsApiResponse response = restClient.get().uri(uriBuilder -> uriBuilder.path("/people/{id}/stats")
            .queryParam("stats", "season")
            .queryParam("season", 2026)
            .queryParam("group", "hitting")
            .build(mlbPlayerId)).retrieve().body(MlbStatsApiResponse.class);

        if (response == null || response.stats() == null || response.stats().isEmpty() || response.stats().get(0).splits() == null || response.stats().get(0).splits().isEmpty()) {
            return null;
        }

        return mapHittingStats(response.stats().get(0).splits().get(0).stat());
    }

    public MlbPitchingStatsResponse getPitchingStats(int mlbPlayerId) {

        if (mlbPlayerId < 0) throw new IllegalArgumentException("MlB player ID must be positive.");

        MlbStatsApiResponse response = restClient.get().uri(uriBuilder -> uriBuilder.path("/people/{id}/stats")
            .queryParam("stats", "season")
            .queryParam("season", 2026)
            .queryParam("group", "pitching")
            .build(mlbPlayerId))
        .retrieve().body(MlbStatsApiResponse.class);

        if (response.stats() == null || response.stats().isEmpty() || response.stats().get(0).splits() == null || response.stats().get(0).splits().isEmpty()) {
            return null;
        }

        return mapPitchingStats(response.stats().get(0).splits().get(0).stat());
    }

}
